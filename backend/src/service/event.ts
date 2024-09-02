import { Elysia, t, Static } from "elysia";
import { Db, db } from "../db";
import { auth } from "../auth";
import {
  event as eventTable,
  ticketOption as ticketOptionTable,
} from "../schema";
import { eq, and, gte, desc } from "drizzle-orm";
import { ForbiddenError, NotFoundDataError } from "../types/errors";
import { User } from "lucia";
import { config, Config } from "../config";
import { Pagination, parsePaginatedResult } from "../utils/pagination";
import { adminGuard, authGuard } from "../utils/guards";

const eventInsert = t.Object({
  name: t.String({ minimum: 1, maximum: 255 }),
  description: t.Optional(t.Nullable(t.String({ minimum: 1 }))),
  pictureUrl: t.String({ format: "uri" }),
  startDate: t.Date(),
  endDate: t.Optional(t.Nullable(t.Date())),
  address: t.Optional(t.Nullable(t.String())),
  draft: t.Boolean(),
});

abstract class EventService {
  static async getEvents(config: Config, db: Db, user: User, cursor?: number) {
    const whereClauses = [eq(eventTable.studentOfficeId, user.studentOfficeId)];
    if (user.role === "student") {
      whereClauses.push(eq(eventTable.draft, false));
    }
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
        ticketOptions: {
          with: {
            tickets: {
              columns: {
                state: true,
              },
            },
          },
        },
      },
      where: and(...whereClauses),
      limit: config.PAGINATION_SIZE + 1,
      orderBy: [desc(eventTable.startDate)],
    });

    let pagination: Pagination;
    ({ data: events, pagination } = parsePaginatedResult(config, events));

    type ParsedEvent = Omit<
      typeof eventTable.$inferSelect,
      "likedEvents" | "ticketOptions"
    > & {
      likeCount: number;
      userLiked: boolean;
      ticketOptions: (Omit<
        typeof ticketOptionTable.$inferSelect,
        "stock" | "tickets"
      > & {
        remainingStock?: number;
      })[];
    };
    const parsedEvents: ParsedEvent[] = events.map((event) => {
      const { likedEvents, ticketOptions, ...rest } = event;
      const likeCount = likedEvents.length;
      const userLiked = likedEvents.some((like) => like.userId === user.id);
      const parsedTicketOptions = event.ticketOptions.map((ticketOption) => {
        const { stock, tickets, ...rest } = ticketOption;
        return {
          ...rest,
          remainingStock: stock ? stock - tickets.length : undefined,
        };
      });

      return {
        ...rest,
        likeCount,
        userLiked,
        ticketOptions: parsedTicketOptions,
      };
    });

    return {
      events: parsedEvents,
      pagination,
    };
  }

  static async addEvent(
    db: Db,
    body: Static<typeof eventInsert>,
    user: User,
  ): Promise<number> {
    const event = {
      studentOfficeId: user.studentOfficeId,
      ...body,
    };
    const res = await db
      .insert(eventTable)
      .values(event)
      .returning({ id: eventTable.id });

    return res[0].id;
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
    body: Static<typeof eventInsert>,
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
    .guard(authGuard, (app) =>
      app.get(
        "",
        async ({ config, db, user, query }) => {
          return await EventService.getEvents(config, db, user!, query.cursor);
        },
        {
          query: t.Object({
            cursor: t.Optional(t.Numeric({ minimum: 0 })),
          }),
        },
      ),
    )
    .guard(adminGuard, (app) =>
      app
        .post(
          "",
          async ({ db, body, user }) => {
            const id = await EventService.addEvent(db, body, user!);
            return { id };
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
            body: eventInsert,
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
