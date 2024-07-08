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

export function studentOfficeController() {
  return new Elysia({ prefix: "/student-offices" })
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
          .get("", async ({ db, user }) => {
            return await db.query.studentOffice.findFirst({
              where: eq(studentOfficeTable.id, user!.studentOfficeId),
            });
          })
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
