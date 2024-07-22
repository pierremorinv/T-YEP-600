import { Elysia, t } from "elysia";
import { Db, db } from "../db";
import { auth } from "../auth";
import { event as eventTable } from "../schema";
import { eq, and, gte, desc } from "drizzle-orm";
import { User } from "lucia";
import { Config, config } from "../config";
import { Pagination, parsePaginatedResult } from "../utils/pagination";

const eventInsert = t.Object({
  name: t.String({ minimum: 1, maximum: 255 }),
  description: t.Optional(t.String({ minimum: 1 })),
  pictureUrl: t.String({ format: "uri" }),
  startDate: t.Date(),
  endDate: t.Optional(t.Date()),
  address: t.Optional(t.String()),
  draft: t.Optional(t.Boolean()),
});
abstract class EventService {
  static async getEvents(config: Config, db: Db, user: User, cursor?: number) {
    const whereClauses = [eq(eventTable.studentOfficeId, user.studentOfficeId)];
    if (cursor) {
      whereClauses.push(gte(eventTable.id, cursor));
    }

    let events = await db.query.event.findMany({
      where: and(...whereClauses),
      limit: config.PAGINATION_SIZE + 1,
      orderBy: [desc(eventTable.startDate)],
    });

    let pagination: Pagination;
    ({ data: events, pagination } = parsePaginatedResult(config, events));

    return {
      events,
      pagination,
    };
  }
  static async addEvent(db: Db, body: typeof eventInsert.static, user: User) {
    const event = {
      studentOfficeId: user.studentOfficeId,
      ...body,
    };
    return await db.insert(eventTable).values(event);
  }

  static async deleteEvent(db: Db, id: number, user: User) {
    return await db
      .delete(eventTable)
      .where(
        and(
          eq(eventTable.studentOfficeId, user.studentOfficeId),
          eq(eventTable.id, id),
        ),
      );
  }
}

export function eventController() {
  return new Elysia({ prefix: "/events" })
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
          .get("", async ({ db, user }) => {
            return await db.query.event.findMany({
              where: eq(eventTable.studentOfficeId, user!.studentOfficeId),
            });
          })
          .post(
            "",
            async ({ db, body, user }) => {
              return await EventService.addEvent(db, body, user!);
            },
            { body: eventInsert },
          )
          .delete(
            "/:id",
            async ({ db, params, user }) => {
              return await EventService.deleteEvent(
                db,
                Number(params.id),
                user!,
              );
            },
            {
              params: t.Object({
                id: t.Numeric({ minimum: 0 }),
              }),
            },
          ),
    );
}
