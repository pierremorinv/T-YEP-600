import { Elysia, t } from "elysia";
import { and, eq, ne } from "drizzle-orm";
import Stripe from "stripe";
import { config } from "../config";
import { db } from "../db";
import { auth } from "../auth";
import { stripe } from "../stripe";
import { NotFoundDataError } from "../types/errors";
import { ticket as ticketTable, event as eventTable } from "../schema";

const ticketValidate = t.Object({
  uid: t.String({ format: "cuid2" }),
  eventId: t.Number({ minimum: 0 }),
});

export function menuItemController() {
  return new Elysia({ prefix: "/tickets" })
    .use(config())
    .use(db())
    .use(stripe())
    .use(auth())
    .guard(
      {
        beforeHandle({ set, user }) {
          if (!user) {
            return (set.status = "Unauthorized");
          }
        },
      },
      (app) =>
        app
          .get("", async ({ db, user }) => {
            return await db.query.ticket.findMany({
              where: and(
                eq(ticketTable.userId, user!.id),
                ne(ticketTable.state, "pending"),
              ),
            });
          })
          .post(
            "validate",
            async ({ db, user, body: { uid } }) => {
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
                .where(
                  and(
                    eq(ticketTable.uid, uid),
                    ne(ticketTable.state, "pending"),
                  ),
                )
                .returning();

              return ticket.length === 1 ? ticket[0] : undefined;
            },
            { body: ticketValidate },
          )
          .post(
            "/order-webhook",
            async ({ db, stripe, body }) => {
              const event = body as Stripe.Event;

              switch (event.type) {
                case "checkout.session.completed": {
                  const paymentLinkId = extractPaymentLinkId(event.data.object);
                  await db
                    .update(ticketTable)
                    .set({ state: "confirmed" })
                    .where(eq(ticketTable.paymentLinkId, paymentLinkId));
                  break;
                }

                case "checkout.session.expired": {
                  const paymentLinkId = extractPaymentLinkId(event.data.object);
                  await stripe.paymentLinks.update(paymentLinkId, {
                    active: false,
                  });
                  await db
                    .delete(ticketTable)
                    .where(eq(ticketTable.paymentLinkId, paymentLinkId));
                  break;
                }

                default:
                  console.log(`Unhandled event type ${event.type}`);
              }

              return { received: true };
            },
            {
              headers: t.Object({ "stripe-signature": t.String() }),
              async parse({
                config,
                stripe,
                set,
                request,
                headers: { "stripe-signature": signature },
                contentType,
              }) {
                if (contentType !== "application/json") {
                  return (set.status = "Unsupported Media Type");
                }

                try {
                  return stripe.webhooks.constructEvent(
                    Buffer.from(await request.arrayBuffer()),
                    signature,
                    config.ORDER_WEBHOOK_SECRET,
                  );
                } catch (err) {
                  return (set.status = "Bad Request");
                }
              },
            },
          ),
    );
}

function extractPaymentLinkId(session: Stripe.Checkout.Session): string {
  if (!session.payment_link) {
    throw new Error("Missing payment link id");
  }

  return typeof session.payment_link === "string"
    ? session.payment_link
    : session.payment_link.id;
}
