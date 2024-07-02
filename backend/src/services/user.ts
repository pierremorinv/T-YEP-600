import { Elysia, Static, t } from "elysia";
import { db } from "../db";
import { auth } from "../auth";
import {
  user as userTable,
  studentOffice as studentOfficeTable,
} from "../schema";
import * as schema from "../schema";
import { or, eq, ne, and } from "drizzle-orm";
import {
  AlreadyTakenError,
  IncorrectError,
  NoMatchError,
  NotFoundError,
} from "../types/errors";
import { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import { createId } from "@paralleldrive/cuid2";

const login = t.String({ format: "username", minLength: 3, maxLength: 30 });
const email = t.String({ format: "email" });
const phone = t.String({ format: "e.164" });
const password = t.String({ minLength: 8 });
// these 3 formats are mutually exclusive
const userLogin = t.Object({
  login: t.Union([login, email, phone]),
  password,
});
const userInsert = t.Object({
  login,
  email,
  schoolEmail: t.Optional(t.String({ format: "email" })),
  password,
  // WARN: non latin names are not supported for now
  fullName: t.String({ minLength: 1, format: "latinName" }),
  phone: phone,
  profilePictureUrl: t.Optional(t.String({ format: "uri" })),
});

export function userService() {
  return new Elysia({ prefix: "/users" })
    .use(db())
    .use(auth())
    .post(
      "/register",
      async ({ body, set, db, auth, session }) => {
        if (session) {
          auth.invalidateSession(session.id);
        }

        const studentOffice = await getStudentOfficeByEmail(db, body.email);
        if (!studentOffice) {
          set.status = "Unprocessable Content";
          const error: NoMatchError = { path: "/email" };
          return error;
        }

        const passwordHash = await Bun.password.hash(body.password);
        const user = {
          ...body,
          passwordHash,
          studentOfficeId: studentOffice.id,
        };

        const errors = await checkUserUniqueFields(db, user);
        if (errors) {
          set.status = "Conflict";
          return errors;
        }

        // possible concurrency problem with the check above,
        // the probability is extremly low so we'll take the chance
        await db.insert(userTable).values(user);
      },
      { body: userInsert },
    )
    .post(
      "/login",
      async ({ body, set, db, auth, session }) => {
        if (session) {
          auth.invalidateSession(session.id);
        }

        const user = await db.query.user.findFirst({
          where: or(
            eq(userTable.login, body.login),
            eq(userTable.email, body.login),
            eq(userTable.phone, body.login),
          ),
        });
        if (!user) {
          set.status = "Unauthorized";
          const error: NotFoundError = { path: "/login" };
          return error;
        }

        const validPassword = Bun.password.verify(
          body.password,
          user?.passwordHash,
        );
        if (!validPassword) {
          set.status = "Unauthorized";
          const error: IncorrectError = { path: "/password" };
          return error;
        }

        session = await auth.createSession(
          user.id,
          {},
          { sessionId: createId() },
        );
        set.headers["Set-Cookie"] = auth
          .createSessionCookie(session.id)
          .serialize();
      },
      { body: userLogin },
    )
    .post("/logout", async ({ set, auth, session }) => {
      if (!session) {
        return (set.status = "Unauthorized");
      }

      await auth.invalidateSession(session.id);
      set.headers["Set-Cookie"] = auth.createBlankSessionCookie().serialize();
    })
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
            return await db.query.user.findFirst({
              where: eq(userTable.id, user!.id),
              columns: {
                passwordHash: false,
                studentOfficeId: false,
              },
            });
          })
          .put(
            "",
            async ({ body, set, db, user }) => {
              const userNew = { id: user!.id, ...body };
              const errors = await checkUserUniqueFields(db, userNew);
              if (errors) {
                set.status = "Conflict";
                return errors;
              }

              // possible concurrency problem with the check above,
              // the probability is extremly low so we'll take the chance
              await db.update(userTable).set(userNew);
            },
            { body: userInsert },
          )
          .delete("", async ({ db, user }) => {
            await db.delete(userTable).where(eq(userTable.id, user!.id));
          }),
    );
}

async function checkUserUniqueFields(
  db: PostgresJsDatabase<typeof schema>,
  user: Static<typeof userInsert> & { id?: number },
): Promise<AlreadyTakenError[] | undefined> {
  const orClauses = [
    eq(userTable.login, user.login),
    eq(userTable.email, user.email),
    eq(userTable.phone, user.phone),
  ];
  if (user.schoolEmail) {
    orClauses.push(eq(userTable.schoolEmail, user.schoolEmail));
  }
  let whereClause = or(...orClauses);
  if (user.id) {
    whereClause = and(whereClause, ne(userTable.id, user.id));
  }

  const matches = await db.query.user.findMany({
    where: whereClause,
    columns: {
      login: true,
      email: true,
      schoolEmail: true,
      phone: true,
    },
  });
  if (matches.length === 0) {
    return;
  }

  let errors: AlreadyTakenError[] = [];
  for (const match of matches) {
    for (const [key, value] of Object.entries(match)) {
      if (user[key as keyof typeof user] === value) {
        errors.push({ path: `/${key}` });
      }
    }
  }
  return errors;
}

// it is assumed that the email has already been validated
async function getStudentOfficeByEmail(
  db: PostgresJsDatabase<typeof schema>,
  email: string,
) {
  const domain = email.split("@")[1];

  return await db.query.studentOffice.findFirst({
    where: eq(studentOfficeTable.domain, domain),
  });
}
