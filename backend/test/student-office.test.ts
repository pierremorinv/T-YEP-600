import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { linkStudentOffice, newUserSession } from "./auth-utils";

const api = treaty(app);
const [sessionHeaders, removeUser] = await newUserSession();

describe("Elysia", () => {
  afterAll(removeUser);

  let studentOffice: any = {
    schoolName: "School Name",
    description: "A valid description",
    profilePictureUrl: "http://example.com/profile.jpg",
    coverPictureUrl: "http://example.com/cover.jpg",
    domain: "bde.com",
  };

  const getStudentOffice = (name: string) =>
    it(name, async () => {
      const { data, error } = await api["student-offices"].get({
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).toEqual(expect.objectContaining(studentOffice));
    });

  it("create a student office", async () => {
    const { data, error } = await api["student-offices"].post(studentOffice, {
      headers: sessionHeaders,
    });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  it("link user to student office", async () => {
    const removeStudentOffice = await linkStudentOffice(
      sessionHeaders,
      "bde.com",
      false,
    );
    afterAll(removeStudentOffice);
  });

  getStudentOffice("get the user's current student office");

  it("update a student office", async () => {
    studentOffice.schoolName = "Updated School Name";
    const { data, error } = await api["student-offices"].put(studentOffice, {
      headers: sessionHeaders,
    });
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  getStudentOffice("get updated student-offices");
});
