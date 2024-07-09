import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import Elysia from "elysia";
import { linkStudentOffice, newUserSession } from "./auth-utils";

const api = treaty(app);
const [sessionHeaders, removeUser] = await newUserSession();
const removeStudentOffice = await linkStudentOffice(sessionHeaders, "bde.com");

describe("Elysia", () => {
  afterAll(removeUser);
  afterAll(removeStudentOffice);

  let publications: any[] = [
    {
      title: "allez le Z",
      content: "appel au français, pour le Z",
      pollOptions: ["oui", "non"],
    },
    {
      title: "oui",
      content: "oui oui oui oui oui oui oui oui oui oui oui oui oui oui",
    },
  ];

  const checkPosts = (name: string) =>
    it(name, async () => {
      const { data, error } = await api.posts.get({
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data?.posts).not.toBeNil();
      expect(data!.posts).toHaveLength(publications.length);
      for (let i = 0; i > data!.posts.length; i++) {
        expect(data!.posts[i]).toEqual(
          expect.objectContaining(publications[i])
        );
      }
      publications = data!.posts;
    });

  for (const post of publications) {
    it("create posts", async () => {
      const { data, error } = await api.posts.post(post, {
        headers: sessionHeaders,
      });
      expect(error).toBeNil();
      expect(data).toBeEmpty();
    });
  }

  checkPosts("get posts");

  it("update a post", async () => {
    publications[0].title = "Allez marine";
    let { id, studentOfficeId, updatedOn, createdOn, pollOptions, ...newpost } =
      publications[0];
    const { data, error } = await api
      .posts({
        id: id,
      })
      .put(newpost, {
        headers: sessionHeaders,
      });
    console.log(data);
    expect(error).toBeNil();
    expect(data).toBeEmpty();
  });

  checkPosts("get updated posts");

  for (let i = 0; i < publications.length; i++) {
    it("delete a post", async () => {
      const { data, error } = await api
        .posts({
          id: publications[i].id,
        })
        .delete(
          {},
          {
            headers: sessionHeaders,
          }
        );
      console.log(error?.value);
      expect(error).toBeNil();
      expect(data).toBeEmpty();
      if (i === publications.length - 1) {
        publications = [];
      }
    });
  }

  checkPosts("get posts after delete");
});
