import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { linkStudentOffice, newUserSession } from "./auth-utils";
import { event } from "../src/schema";

app.decorator.config.PAGINATION_SIZE = 2;

const api = treaty(app);
const [sessionHeaders, removeUser] = await newUserSession();
const removeStudentOffice = await linkStudentOffice(sessionHeaders);

describe("Elysia", () => {
  afterAll(removeUser);
  afterAll(removeStudentOffice);

  let eventsToUpdate: number[] = [];

  let eventslikes: any[] = [];

  let listevents: any[] = [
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

  const checkPosts = (name: string) =>
    it(name, async () => {
      let hasNextPage = true;
      let queryParams: any = {};
      const events = [];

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
          listevents.length - events.length,
        );
        expect(data!.events).toHaveLength(expectedLength);
        for (let i = 0; i > data!.events.length; i++) {
          expect(data!.events[i]).toEqual(
            expect.objectContaining(listevents[i + listevents.length]),
          );
        }
        events.push(...data!.events);

        expect(data!.pagination).not.toBeNil();
        expect(data!.pagination.hasNextPage).toEqual(
          events.length < listevents.length,
        );
        hasNextPage = data!.pagination.hasNextPage;
        queryParams = {
          cursor:
            "nextCursor" in data!.pagination
              ? data!.pagination.nextCursor
              : undefined,
        };
        eventslikes = eventslikes.concat(events.map((event) => event.id));
      }
      listevents = events;
    });

  for (const event of listevents) {
    it("create events", async () => {
      const { data, error } = await api.events.post(event, {
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).toBeEmpty();
    });
  }
  checkPosts("get events");

  it(`like event`, async () => {
    eventslikes.shift();
    eventslikes.shift();
    const { data, error } = await api["like-events"].post(
      { eventId: eventslikes[0] },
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
    console.log(data);
    expect(error).toBeNil();
    expect(data!.events).not.toBeNil();
    expect(data!.events[0].userLiked).toEqual(true);
  });

  it(`unlike event`, async () => {
    const { data, error } = await api["like-events"].delete(
      { eventId: eventslikes[0] },
      {
        headers: sessionHeaders,
      },
    );
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  for (let i = 0; i < listevents.length; i++) {
    it("delete an event", async () => {
      const { data, error } = await api
        .events({
          id: listevents[i].id,
        })
        .delete(
          {},
          {
            headers: sessionHeaders,
          },
        );

      if (!listevents[i].draft) {
        expect(error).not.toBeNil();
        expect(error!.status).toEqual(403); // Forbidden error
        eventsToUpdate.push(listevents[i].id);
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
    listevents = [];
  });

  checkPosts("get events");
});
