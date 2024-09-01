import { Elysia, t } from "elysia";
import { eq, min } from "drizzle-orm";
import { db } from "../db";
import { auth } from "../auth";
import { menuItem as menuItemTable } from "../schema";
import { currencies } from "../types/currency";
import { StringLiteralUnion } from "../utils/formats";

const menuItemInsert = t.Object({
  name: t.String({ minLength: 1, maxLength: 64 }),
  currency: StringLiteralUnion([...currencies]),
  price: t.String({ minimum: 0 }),
  pictureUrl: t.Optional(t.Nullable(t.String({ format: "uri" }))),
});

const menuItemUpdate = t.Composite([
  menuItemInsert,
  t.Object({
    id: t.Number({ minnum: 0 }),
  }),
]);

const menuItemDelete = t.Object({
  id: t.Numeric({ min: 0 }),
});

export function menuItemController() {
  return new Elysia({ prefix: "/menu-items" })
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
            return await db.query.menuItem.findMany({
              where: eq(menuItemTable.studentOfficeId, user!.studentOfficeId),
            });
          })
          .guard(
            {
              beforeHandle({ set, user }) {
                if (user!.role !== "admin") {
                  return (set.status = "Unauthorized");
                }
              },
            },
            (app) =>
              app
                .post(
                  "",
                  async ({ db, body, user }) => {
                    const menuItem = {
                      studentOfficeId: user!.studentOfficeId,
                      ...body,
                    };
                    return await db.insert(menuItemTable).values(menuItem);
                  },
                  { body: menuItemInsert },
                )
                .put(
                  "",
                  async ({ db, body, user }) => {
                    const menuItem = {
                      studentOfficeId: user!.studentOfficeId,
                      ...body,
                    };
                    return await db
                      .update(menuItemTable)
                      .set(menuItem)
                      .where(eq(menuItemTable.id, body.id));
                  },
                  { body: menuItemUpdate },
                )
                .delete(
                  "/:id",
                  async ({ db, params: { id } }) => {
                    return await db
                      .delete(menuItemTable)
                      .where(eq(menuItemTable.id, id));
                  },
                  { params: menuItemDelete },
                ),
          ),
    );
}
