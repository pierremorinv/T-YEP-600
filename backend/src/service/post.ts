import { Elysia, t } from "elysia";
import { Db, db } from "../db";
import { auth } from "../auth";
import { post as postTable } from "../schema";
import { desc, eq, and, isNotNull, gte } from "drizzle-orm";
import { Config, config } from "../config";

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

abstract class PostService {
  static async getPosts(
    config: Config,
    db: Db,
    studentOfficeId: number,
    cursor?: number,
  ) {
    const paginationSize = Number(config.PAGINATION_SIZE);
    const whereClauses = [eq(postTable.studentOfficeId, studentOfficeId)];
    if (cursor) {
      whereClauses.push(gte(postTable.id, cursor));
    }

    let posts = await db.query.post.findMany({
      with: {
        votes: {
          columns: {
            optionIndex: true,
          },
        },
      },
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
  }
}

export function postController() {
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
              return await PostService.getPosts(
                config,
                db,
                user!.studentOfficeId,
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
              const postItem = {
                studentOfficeId: user!.studentOfficeId,
                ...body,
              };
              return await db.insert(postTable).values(postItem);
            },
            { body: postInsert },
          )
          .put(
            "/:id",
            async ({ db, body, params, user }) => {
              const post = {
                studentOfficeId: user!.studentOfficeId,
                updatedOn: new Date(),
                body,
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
