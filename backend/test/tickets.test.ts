import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { newStudentOfficeWithUserSession } from "./auth-utils";
import { event as eventTable } from "../src/schema";
import {
  ticketOption as ticketOptionTable,
  ticket as ticketTable,
} from "../src/schema";

app.decorator.config.PAGINATION_SIZE = 2;

const api = treaty(app);
const [sessionHeaders, cleanDb] = await newStudentOfficeWithUserSession();

describe("Elysia", () => {
  afterAll(cleanDb);

  const event: any = {
    name: "event1",
    pictureUrl: "https://www.google.com",
    startDate: new Date("2022-01-01T00:00:00.000Z"),
    draft: true,
  };

  let ticketOptions: any[] = [
    {
      name: "option1",
      currency: "EUR",
      price: "1",
      stock: 10,
    },
    {
      name: "option2",
      currency: "EUR",
      price: "2",
      stock: 5,
    },
  ];

  it("create event", async () => {
    const { data, error } = await api.events.post(event, {
      headers: sessionHeaders,
    });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  it("get event - retreive event id", async () => {
    let queryParams = {};
    const { data, error } = await api.events.get({
      headers: sessionHeaders,
      query: queryParams,
    });
    expect(error).toBeNil();
    expect(data!.events).not.toBeNil();
    expect(data!.events).toHaveLength(1);
    event.id = data!.events[0].id;
    for (let i = 0; i < ticketOptions.length; i++) {
      ticketOptions[i].eventId = event.id;
    }
  });

  for (const ticketOption of ticketOptions) {
    it("create a ticket option", async () => {
      const { data, error } = await api["ticket-options"].post(ticketOption, {
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).toBeEmpty();
    });
  }

  it("get event - retreive ticket option ids", async () => {
    let queryParams = {};
    const { data, error } = await api.events.get({
      headers: sessionHeaders,
      query: queryParams,
    });
    expect(error).toBeNil();
    expect(data!.events).not.toBeNil();
    expect(data!.events).toHaveLength(1);
    for (let i = 0; i < ticketOptions.length; i++) {
      expect(data!.events[0].ticketOptions[i].name).toEqual(
        ticketOptions[i].name,
      );
      ticketOptions[i].id = data!.events[0].ticketOptions[i].id;
    }
  });

  it("update a ticket option", async () => {
    ticketOptions[0].stock = 4;
    const { eventId, ...rest } = ticketOptions[0];
    const { data, error } = await api["ticket-options"].put(rest, {
      headers: sessionHeaders,
    });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  it("delete a ticket option", async () => {
    const { data, error } = await api["ticket-options"]({
      id: ticketOptions[1].id,
    }).delete({}, { headers: sessionHeaders });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
    ticketOptions.splice(1, 1);
  });

  it(`update event - not draft`, async () => {
    event.draft = false;
    const { id, ...rest } = event;
    const { data, error } = await api
      .events({ id: event.id })
      .put(rest, { headers: sessionHeaders });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  function orderTickets(
    name: string,
    mustFail: boolean,
    ticketOptionIdx: number,
    quantity: number,
  ) {
    it(name, async () => {
      const { data, error } = await api["ticket-options"].order.post(
        { id: ticketOptions[ticketOptionIdx].id, quantity },
        { headers: sessionHeaders },
      );
      if (mustFail) {
        expect(error).not.toBeNil();
        expect(data).toBeNil();
      } else {
        expect(error).toBeNil();
        expect(data).toHaveProperty("paymentUrl");
        console.log(data);
      }
    });
  }

  orderTickets("order tickets - stock to low", true, 0, 5);
  orderTickets("order tickets - ok", false, 0, 2);
  orderTickets("order tickets - stock to low", true, 0, 3);

  // FIXME: find a way to perform stripe checkout in test
  // and call /tickets/validate afterwards

  it(`get tickets`, async () => {
    const { data, error } = await api.tickets.get({ headers: sessionHeaders });
    expect(error).toBeNil();
    // expect(data).not.toBeEmpty();
    expect(data).toHaveLength(0);
  });

  it(`force delete resources`, async () => {
    await app.decorator.db.delete(ticketTable);
    await app.decorator.db.delete(ticketOptionTable);
    await app.decorator.db.delete(eventTable);
  });
});
