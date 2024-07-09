import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import { post as postTable } from "../schema";
import { desc, eq, and, isNotNull, gte } from "drizzle-orm";
import { config } from "../config";

const postUpdate = t.Object({
  title: t.String({ minLength: 1, maxLength: 255 }),
  content: t.String(isNotNull),
});

const postInsert = t.Composite([
  postUpdate,
  t.Object({
    pollOptions: t.Optional(
      t.Array(t.String({ minLength: 1, maxLength: 255 })),
    ),
  }),
]);

export function postService() {
  return new Elysia({ prefix: "/posts" })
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
              const paginationSize = Number(config.PAGINATION_SIZE);
              const whereClauses = [
                eq(postTable.studentOfficeId, user!.studentOfficeId),
              ];
              if (query.cursor) {
                whereClauses.push(gte(postTable.id, query.cursor));
              }

              let posts = await db.query.post.findMany({
                where: and(...whereClauses),
                limit: paginationSize + 1,
                orderBy: [desc(postTable.createdOn)],
              });

              if (posts.length === 0) {
                return { posts: [], pagination: { hasNextPage: false } };
              }
              const hasNextPage = posts.length > paginationSize;
              const pagination = {
                hasNextPage,
                nextCursor: hasNextPage ? posts[0].id : undefined,
              };
              posts = pagination.hasNextPage ? posts.slice(1) : posts;

              return {
                posts,
                pagination,
              };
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
              const { pollOptions, ...rest } = body;
              const postItem = {
                pollOptions: pollOptions ?? [],
                studentOfficeId: user!.studentOfficeId,
                ...rest,
              };
              return await db.insert(postTable).values(postItem);
            },
            { body: postInsert },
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

              return await db
                .update(postTable)
                .set(post)
                .where(eq(postTable.id, Number(params.id)));
            },
            { body: postUpdate },
          )
          .delete("/:id", async ({ db, params }) => {
            return await db
              .delete(postTable)
              .where(eq(postTable.id, Number(params.id)));
          }),
    );
}
