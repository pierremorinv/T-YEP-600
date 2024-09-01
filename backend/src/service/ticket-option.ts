import { Elysia, Static, t } from "elysia";
import { User } from "lucia";
import Stripe from "stripe";
import { and, count, eq, sql } from "drizzle-orm";
import { Config, config } from "../config";
import { Db, db } from "../db";
import { stripe } from "../stripe";
import { auth } from "../auth";
import {
  event as eventTable,
  ticketOption as ticketOptionTable,
} from "../schema";
import { currencies } from "../types/currency";
import { ForbiddenError, NotFoundDataError } from "../types/errors";
import { StringLiteralUnion } from "../utils/formats";
import { adminGuard } from "../utils/guards";

const ticketOptionBase = t.Object({
  name: t.String({ minLength: 1, maxLength: 64 }),
  currency: StringLiteralUnion([...currencies]),
  price: t.String(),
  stock: t.Number({ minimum: 1 }),
});

const ticketOptionUpdate = t.Composite([
  ticketOptionBase,
  t.Object({
    id: t.Number({ minnum: 0 }),
  }),
]);

const ticketOptionCreate = t.Composite([
  ticketOptionBase,
  t.Object({
    eventId: t.Number({ minnum: 0 }),
  }),
]);

const ticketOptionDelete = t.Object({
  id: t.Numeric({ minimum: 0 }),
});

const ticketOptionOrder = t.Object({
  id: t.Number({ minimum: 0 }),
  quantity: t.Number({ minimum: 0 }),
});

abstract class TicketOptionService {
  static async create(
    db: Db,
    user: User,
    ticketOption: Static<typeof ticketOptionCreate>,
  ) {
    await checkEvent(db, ticketOption.eventId, user!.studentOfficeId);
    await db.insert(ticketOptionTable).values(ticketOption);
  }

  static async update(
    db: Db,
    user: User,
    ticketOption: Static<typeof ticketOptionUpdate>,
  ) {
    await checkTicketOption(db, ticketOption.id, user!.studentOfficeId);
    return await db
      .update(ticketOptionTable)
      .set(ticketOption)
      .where(eq(ticketOptionTable.id, ticketOption.id));
  }

  static async delete(db: Db, user: User, id: number) {
    await checkTicketOption(db, id, user!.studentOfficeId);
    await db.delete(ticketOptionTable).where(eq(ticketOptionTable.id, id));
  }

  static async order(
    config: Config,
    db: Db,
    stripe: Stripe,
    user: User,
    order: Static<typeof ticketOptionOrder>,
  ) {
    const ticketOption = await db.query.ticketOption.findFirst({
      where: eq(ticketOptionTable.id, order.id),
      columns: { name: true, price: true, currency: true },
      with: { event: { columns: { draft: true } } },
    });
    if (!ticketOption) {
      throw new NotFoundDataError("purchase_request", ["/id"]);
    }
    if (ticketOption.event.draft) {
      throw new Error("cannot purchase a ticket for a draft event");
    }

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            unit_amount: parseFloat(ticketOption.price) * 100,
            currency: ticketOption.currency,
            product_data: { name: ticketOption.name },
          },
          quantity: order.quantity,
        },
      ],
      success_url: `${config.FRONTEND_URL}/ticket`,
      cancel_url: config.FRONTEND_URL,
    });

    try {
      await db.execute(
        sql`CALL reserve_tickets(
          ${order.id},
          ${order.quantity},
          ${user!.id},
          ${checkoutSession.id}
        )`,
      );
    } catch (err) {
      await stripe.checkout.sessions.expire(checkoutSession.id);
      throw new Error(`Failed to reserve tickets`);
    }

    return { paymentUrl: checkoutSession.url };
  }
}

export function ticketOptionController() {
  return new Elysia({ prefix: "/ticket-options" })
    .use(config())
    .use(db())
    .use(stripe())
    .use(auth())
    .guard(adminGuard, (app) =>
      app
        .post(
          "",
          async ({ db, body, user }) => {
            await TicketOptionService.create(db, user!, body);
          },
          { body: ticketOptionCreate },
        )
        .put(
          "",
          async ({ db, body, user }) => {
            await TicketOptionService.update(db, user!, body);
          },
          { body: ticketOptionUpdate },
        )
        .delete(
          "/:id",
          async ({ db, params: { id }, user }) => {
            await TicketOptionService.delete(db, user!, id);
          },
          { params: ticketOptionDelete },
        )
        .post(
          "/order",
          async ({ config, db, stripe, body, user }) => {
            return await TicketOptionService.order(
              config,
              db,
              stripe,
              user!,
              body,
            );
          },
          { body: ticketOptionOrder },
        ),
    );
}

async function checkEvent(db: Db, eventId: number, studentOfficeId: number) {
  const [{ rowNum }] = await db
    .select({ rowNum: count() })
    .from(eventTable)
    .where(
      and(
        eq(eventTable.id, eventId),
        eq(eventTable.studentOfficeId, studentOfficeId),
      ),
    );

  if (rowNum !== 1) {
    throw new NotFoundDataError("event", ["id"]);
  }
}

async function checkTicketOption(db: Db, id: number, studentOfficeId: number) {
  const rows = await db
    .select({ draft: eventTable.draft })
    .from(ticketOptionTable)
    .fullJoin(eventTable, eq(eventTable.id, ticketOptionTable.eventId))
    .where(
      and(
        eq(ticketOptionTable.id, id),
        eq(eventTable.studentOfficeId, studentOfficeId),
      ),
    );

  if (rows.length !== 1) {
    throw new NotFoundDataError("ticket_option", ["id"]);
  }
  if (!rows[0].draft) {
    throw new ForbiddenError(
      "The ticket option is notin a draft state, update forbidden.",
    );
  }
}
