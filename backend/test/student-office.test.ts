import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { newUserSession } from "./auth-utils";
import { Update } from "@sinclair/typebox/value";

const api = treaty(app);
const [sessionHeaders, cleanDb] = await newUserSession();

describe("Elysia", () => {
  afterAll(cleanDb);

  let validBody: any = {
    schoolName: "Valid School Name",
    description: "A valid description",
    profilePictureUrl: "http://example.com/profile.jpg",
    coverPictureUrl: "http://example.com/cover.jpg",
    domain: "bde.com",
  };

  const checkvalidBody = (name: string) =>
    it(name, async () => {
      const { data, error } = await api["student-offices"].get({
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).not.toBeNil();
    });

  // FIXME: add student office

  it("create a student-offices", async () => {
    const { data, error } = await api["student-offices"].post(validBody, {
      headers: sessionHeaders,
    });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  checkvalidBody("get student-offices");

  it("update a student-offices", async () => {
    const { id, ...updateSchool } = validBody;
    updateSchool.schoolName = "Updated School Name";
    const { data, error } = await api["student-offices"].put(updateSchool, {
      headers: sessionHeaders,
    });

    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  checkvalidBody("get updated student-offices");
});
