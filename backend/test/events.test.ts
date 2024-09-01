import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { newStudentOfficeWithUserSession } from "./auth-utils";

app.decorator.config.PAGINATION_SIZE = 2;

const api = treaty(app);
const [sessionHeaders, cleanDb] = await newStudentOfficeWithUserSession();

describe("Elysia", () => {
  afterAll(cleanDb);

  let events: any[] = [
    {
      name: "event1",
      pictureUrl: "https://www.google.com",
      startDate: "2022-01-01T00:00:00.000Z",
      draft: true,
    },
    {
      name: "event2",
      pictureUrl: "https://www.google.com",
      startDate: "2023-01-01T00:00:00.000Z",
      draft: true,
    },
    {
      name: "event3",
      pictureUrl: "https://www.google.com",
      startDate: "2024-01-01T00:00:00.000Z",
      draft: false,
    },
  ];
  let eventLikes: any[] = [];
  let eventsToUpdate: number[] = [];

  const checkEvents = (name: string) =>
    it(name, async () => {
      let hasNextPage = true;
      let queryParams: any = {};
      const eventList = [];

      while (hasNextPage) {
        const { data, error } = await api.events.get({
          headers: sessionHeaders,
          query: queryParams,
        });
        expect(error).toBeNil();
        expect(data).not.toBeNil();
        expect(data!.events).not.toBeNil();
        const expectedLength = Math.min(
          app.decorator.config.PAGINATION_SIZE,
          events.length - eventList.length,
        );
        expect(data!.events).toHaveLength(expectedLength);
        for (let i = 0; i > data!.events.length; i++) {
          expect(data!.events[i]).toEqual(
            expect.objectContaining(events[i + events.length]),
          );
        }
        eventList.push(...data!.events);

        expect(data!.pagination).not.toBeNil();
        expect(data!.pagination.hasNextPage).toEqual(
          eventList.length < events.length,
        );
        hasNextPage = data!.pagination.hasNextPage;
        queryParams = {
          cursor:
            "nextCursor" in data!.pagination
              ? data!.pagination.nextCursor
              : undefined,
        };
        eventLikes = eventLikes.concat(eventList.map((event) => event.id));
      }
      events = eventList;
    });

  for (const event of events) {
    it("create events", async () => {
      const { data, error } = await api.events.post(event, {
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).toBeEmpty();
    });
  }
  checkEvents("get events");

  it(`like event`, async () => {
    eventLikes.shift();
    eventLikes.shift();
    const { data, error } = await api["like-events"].post(
      { eventId: eventLikes[0] },
      {
        headers: sessionHeaders,
      },
    );
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  it("get liked events", async () => {
    let queryParams = {};
    const { data, error } = await api.events.get({
      headers: sessionHeaders,
      query: queryParams,
    });
    expect(error).toBeNil();
    expect(data!.events).not.toBeNil();
    expect(data!.events[0].userLiked).toEqual(true);
  });

  it(`unlike event`, async () => {
    const { data, error } = await api["like-events"].delete(
      { eventId: eventLikes[0] },
      {
        headers: sessionHeaders,
      },
    );
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  for (let i = 0; i < events.length; i++) {
    it("delete an event", async () => {
      const { data, error } = await api
        .events({
          id: events[i].id,
        })
        .delete(
          {},
          {
            headers: sessionHeaders,
          },
        );

      if (!events[i].draft) {
        expect(error).not.toBeNil();
        expect(error!.status).toEqual(403); // Forbidden error
        eventsToUpdate.push(events[i].id);
      } else {
        expect(error).toBeNil();
        expect(data).toBeEmpty();
      }
    });
  }

  it(`update event`, async () => {
    const updateData = { draft: true };
    const { data, error } = await api
      .events({
        id: eventsToUpdate[0],
      })
      .put(updateData, {
        headers: sessionHeaders,
      });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  it(`delete event`, async () => {
    const { data, error } = await api
      .events({
        id: eventsToUpdate[0],
      })
      .delete(
        {},
        {
          headers: sessionHeaders,
        },
      );
    expect(error).toBeNil();
    expect(data).toBeEmpty();
    events = [];
  });

  checkEvents("get events");
});
