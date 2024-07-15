import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import { studentOffice as studentOfficeTable } from "../schema";
import { eq } from "drizzle-orm";

const studentOfficeCreate = t.Object({
  schoolName: t.String({ minLength: 3 }),
  description: t.Optional(t.Nullable(t.String())),
  profilePictureUrl: t.Optional(t.Nullable(t.String({ format: "uri" }))),
  coverPictureUrl: t.Optional(t.Nullable(t.String({ format: "uri" }))),
  domain: t.String({ format: "hostname" }),
});

const studentOfficeGet = t.Object({
  domain: t.Optional(t.String({ minLength: 3 })),
});

export function studentOfficeController() {
  return new Elysia({ prefix: "/student-offices" })
    .use(db())
    .use(auth())
    .get(
      "",
      async ({ set, query, db, user }) => {
        if (query.domain) {
          return await db.query.studentOffice.findMany({
            where: eq(studentOfficeTable.domain, query.domain!),
          });
        }

        if (!user) {
          return (set.status = "Unauthorized");
        }

        return await db.query.studentOffice.findFirst({
          where: eq(studentOfficeTable.id, user!.studentOfficeId),
        });
      },
      {
        query: studentOfficeGet,
      },
    )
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
          .post(
            "",
            async ({ body, db }) => {
              await db.insert(studentOfficeTable).values(body);
            },
            {
              body: studentOfficeCreate,
            },
          )
          .put(
            "",
            async ({ body, db, user }) => {
              await db
                .update(studentOfficeTable)
                .set(body)
                .where(eq(studentOfficeTable.id, user!.studentOfficeId));
            },
            {
              body: studentOfficeCreate,
            },
          ),
    );
}
