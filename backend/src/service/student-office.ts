import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import {
  studentOffice as studentOfficeTable,
  user as userTable,
} from "../schema";
import { Name, eq } from "drizzle-orm";
import { studentOffice } from "../schema";

const studentOfficeInsert = t.Object({
  schoolName: t.String({ minLength: 3 }),
  description: t.Optional(t.String()),
  profilePictureUrl: t.Optional(t.String({ format: "uri" })),
  coverPictureUrl: t.Optional(t.String({ format: "uri" })),
  domain: t.String({ format: "hostname" }), // TODO: custom format
});

export function studentOfficeService() {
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
              body: studentOfficeInsert,
            }
          )
          .put(
            "",
            async ({ body, db, user }) => {
              const studentOffice = {
                id: user!.studentOfficeId,
                ...body,
              };
              await db.update(studentOfficeTable).set(studentOffice);
            },
            {
              body: studentOfficeInsert,
            }
          )
    );
}
