import { Elysia, t } from "elysia";
import { Db, db } from "../db";
import { auth } from "../auth";
import { event as eventTable } from "../schema";
import { eq, and, gte, desc } from "drizzle-orm";
import { ForbiddenError, NotFoundDataError } from "../types/errors";
import { User } from "lucia";
import { config, Config } from "../config";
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

const eventUpdate = t.Partial(eventInsert);

abstract class EventService {
  static async getEvents(config: Config, db: Db, user: User, cursor?: number) {
    const whereClauses = [eq(eventTable.studentOfficeId, user.studentOfficeId)];
    if (cursor) {
      whereClauses.push(gte(eventTable.id, cursor));
    }

    let events = await db.query.event.findMany({
      with: {
        likedEvents: {
          columns: {
            userId: true,
          },
        },
      },
      where: and(...whereClauses),
      limit: config.PAGINATION_SIZE + 1,
      orderBy: [desc(eventTable.startDate)],
    });

    let pagination: Pagination;
    ({ data: events, pagination } = parsePaginatedResult(config, events));

    type ParsedEvent = Omit<(typeof events)[0], "likedEvents"> & {
      likedEvents?: number[];
      userLiked?: boolean;
    };
    const parsedEvents: ParsedEvent[] = events.map((event) => {
      const { likedEvents, ...rest } = event;
      const likedCount = likedEvents.length;
      const userLiked = likedEvents.some((like) => like.userId === user.id);

      return {
        ...rest,
        likedCount,
        userLiked,
      };
    });

    return {
      events: parsedEvents,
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
    const event = await db.query.event.findFirst({
      where: and(
        eq(eventTable.id, id),
        eq(eventTable.studentOfficeId, user.studentOfficeId),
      ),
    });

    if (!event) {
      throw new NotFoundDataError("Event", ["/events"]);
    }

    if (!event.draft) {
      throw new ForbiddenError("Only draft events can be deleted");
    }
    return await db
      .delete(eventTable)
      .where(
        and(
          eq(eventTable.studentOfficeId, user.studentOfficeId),
          eq(eventTable.id, id),
        ),
      );
  }
  static async updateEvent(
    db: Db,
    id: number,
    body: typeof eventUpdate.static,
    user: User,
  ) {
    const event = await db.query.event.findFirst({
      where: and(
        eq(eventTable.id, id),
        eq(eventTable.studentOfficeId, user.studentOfficeId),
      ),
    });

    if (!event) {
      throw new NotFoundDataError("Event", ["/events"]);
    }

    return await db
      .update(eventTable)
      .set(body)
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
    .use(config())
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
          .get(
            "",
            async ({ config, db, user, query }) => {
              return await EventService.getEvents(
                config,
                db,
                user!,
                query.cursor,
              );
            },
            {
              query: t.Object({
                cursor: t.Optional(t.Numeric({ minimum: 0 })),
              }),
            },
          )
          .post(
            "",
            async ({ db, body, user }) => {
              return await EventService.addEvent(db, body, user!);
            },
            { body: eventInsert },
          )
          .put(
            "/:id",
            async ({ db, params, body, user }) => {
              return await EventService.updateEvent(db, params.id, body, user!);
            },
            {
              params: t.Object({
                id: t.Numeric({ minimum: 0 }),
              }),
              body: eventUpdate,
            },
          )
          .delete(
            "/:id",
            async ({ db, params, user }) => {
              await EventService.deleteEvent(db, params.id, user!);
            },
            {
              params: t.Object({
                id: t.Numeric({ minimum: 0 }),
              }),
            },
          ),
    );
}
