import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import { post as postTable } from "../schema";
import { desc, eq, gt, and, isNotNull } from "drizzle-orm";

const postUpdate = t.Object({
  title: t.String({ minLength: 1, maxLength: 255 }),
  content: t.String(isNotNull),
});

const postInsert = t.Composite([
  postUpdate,
  t.Object({
    pollOptions: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 255 }))
    ),
  }),
]);

export function postService() {
  return new Elysia({ prefix: "/posts" })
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
          .get("", async ({ db, user, query }) => {
            const limit = 20;
            const cursor = query.cursor ? Number(query.cursor) : undefined;
            const whereClauses = [
              eq(postTable.studentOfficeId, user!.studentOfficeId),
            ];
            if (cursor) {
              whereClauses.push(gt(postTable.id, cursor));
            }

            const posts = await db.query.post.findMany({
              where: and(...whereClauses),
              limit: limit + 1,
              orderBy: [desc(postTable.createdOn)],
            });

            const hasNextPage = posts.length > limit;
            const results = hasNextPage ? posts.slice(0, -1) : posts;

            return {
              posts: results,
              pagination: {
                hasNextPage,
                nextCursor: hasNextPage ? results[results.length - 1].id : null,
              },
            };
          })
          .post(
            "",
            async ({ db, body, user }) => {
              const { pollOptions, ...rest } = body;
              const postItem = {
                pollOptions: pollOptions ?? [],
                studentOfficeId: user!.studentOfficeId,
                ...rest,
              };
              return await db.insert(postTable).values(postItem);
            },
            { body: postInsert }
          )
          .put(
            "/:id",
            async ({ db, body, params, user }) => {
              const { ...rest } = body;
              const post = {
                studentOfficeId: user!.studentOfficeId,
                updatedOn: new Date(),
                ...rest,
              };
              if (!post) {
                return { status: "Not Found" };
              }
              if (post.studentOfficeId !== 1) {
                return { status: "Forbidden" };
              }

              return await db
                .update(postTable)
                .set(post)
                .where(eq(postTable.id, Number(params.id)));
            },
            { body: postUpdate }
          )
          .delete("/:id", async ({ db, params }) => {
            return await db
              .delete(postTable)
              .where(eq(postTable.id, Number(params.id)));
          })
    );
}
