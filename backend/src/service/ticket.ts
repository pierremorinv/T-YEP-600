import { Elysia, t } from "elysia";
import { and, eq, ne } from "drizzle-orm";
import Stripe from "stripe";
import { config, Config } from "../config";
import { Db, db } from "../db";
import { auth } from "../auth";
import { stripe } from "../stripe";
import { NotFoundDataError } from "../types/errors";
import { ticket as ticketTable, event as eventTable } from "../schema";
import { User } from "lucia";
import { adminGuard, authGuard } from "../utils/guards";

const ticketValidate = t.Object({
  uid: t.String({ format: "cuid2" }),
  eventId: t.Number({ minimum: 0 }),
});

abstract class TicketService {
  static async get(
    db: Db,
    user: User,
  ): Promise<(typeof ticketTable.$inferSelect)[]> {
    return await db.query.ticket.findMany({
      where: and(
        eq(ticketTable.userId, user!.id),
        ne(ticketTable.state, "pending"),
      ),
    });
  }

  static async validate(
    db: Db,
    user: User,
    uid: string,
  ): Promise<typeof ticketTable.$inferSelect | undefined> {
    const res = await db.query.ticket.findFirst({
      columns: {},
      with: {
        ticketOption: {
          columns: {},
          with: { event: { columns: {} } },
        },
      },
      where: and(
        eq(ticketTable.uid, uid),
        eq(eventTable.studentOfficeId, user!.studentOfficeId),
      ),
    });
    if (!res) {
      throw new NotFoundDataError("ticket", ["/uid"]);
    }

    const ticket = await db
      .update(ticketTable)
      .set({ state: "used" })
      .where(and(eq(ticketTable.uid, uid), ne(ticketTable.state, "pending")))
      .returning();

    return ticket.length === 1 ? ticket[0] : undefined;
  }

  static async orderWebhook(db: Db, body: Stripe.Event) {
    switch (body.type) {
      case "checkout.session.completed": {
        await db
          .update(ticketTable)
          .set({ state: "confirmed" })
          .where(eq(ticketTable.checkoutSessionId, body.data.object.id));
        break;
      }

      case "checkout.session.expired": {
        await db
          .delete(ticketTable)
          .where(eq(ticketTable.checkoutSessionId, body.data.object.id));
        break;
      }

      default:
        console.log(`Unhandled event type ${body.type}`);
    }
  }
}

export function ticketController() {
  return new Elysia({ prefix: "/tickets" })
    .use(config())
    .use(db())
    .use(stripe())
    .use(auth())
    .post(
      "/order-webhook",
      async ({ db, body }) => {
        await TicketService.orderWebhook(db, body as Stripe.Event);
        return { received: true };
      },
      {
        headers: t.Object({ "stripe-signature": t.String() }),
        body: t.Not(t.Undefined()),
        parse: parseStripeEvent,
      },
    )
    .guard(authGuard, (app) =>
      app.get("", async ({ db, user }) => {
        return await TicketService.get(db, user!);
      }),
    )
    .guard(adminGuard, (app) =>
      app.post(
        "validate",
        async ({ db, user, body: { uid } }) => {
          return await TicketService.validate(db, user!, uid);
        },
        { body: ticketValidate },
      ),
    );
}

async function parseStripeEvent(ctx: {
  config: Config;
  stripe: Stripe;
  contentType: string;
  headers: { "stripe-signature": string };
  request: Request;
}) {
  if (ctx.contentType !== "application/json") {
    throw new Error("Unsupported media type.");
  }

  try {
    return await ctx.stripe.webhooks.constructEventAsync(
      await ctx.request.text(),
      ctx.headers["stripe-signature"],
      ctx.config.ORDER_WEBHOOK_SECRET,
    );
  } catch (err) {
    throw new Error("Bad request.");
  }
}
