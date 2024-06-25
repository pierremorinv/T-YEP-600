import { Elysia, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import {
  studentOffice as studentOfficeTable,
  user as userTable,
} from "../schema";
import { Name, eq } from "drizzle-orm";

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
            set.status = "Unauthorized";
            return;
          }
        },
      },
      (app) =>
        app
          .get("", async ({ db, user }) => {
            return await db
              .select()
              .from(studentOfficeTable)
              .leftJoin(userTable, eq(studentOfficeTable.id, userTable.id))
              .where(eq(userTable.id, user!.id));
          })
          .post(
            "",
            async ({ body, db }) => {
              return await db
                .insert(studentOfficeTable)
                .values(body)
                .returning();
            },
            {
              body: studentOfficeInsert,
            }
          )
          .put(
            "",
            async ({ body, db }) => {
              return await db.update(studentOfficeTable).set(body);
            },
            {
              body: studentOfficeInsert,
            }
          )
    );
}
