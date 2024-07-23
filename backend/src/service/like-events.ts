import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import { likedEvent as likedEventTable } from "../schema";
import { and, eq } from "drizzle-orm";

const likeEvent = t.Object({
  eventId: t.Integer(),
});

export function likeEventController() {
  return new Elysia({ prefix: "/like-events" })
    .use(db())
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
          .post(
            "",
            async ({ db, body, user }) => {
              const { eventId } = body;
              return await db
                .insert(likedEventTable)
                .values({
                  userId: user!.id,
                  eventId,
                })
                .onConflictDoNothing();
            },
            { body: likeEvent },
          )
          .delete(
            "",
            async ({ db, body, user }) => {
              const { eventId } = body;
              return await db
                .delete(likedEventTable)
                .where(
                  and(
                    eq(likedEventTable.userId, user!.id),
                    eq(likedEventTable.eventId, eventId),
                  ),
                );
            },
            { body: likeEvent },
          ),
    );
}
