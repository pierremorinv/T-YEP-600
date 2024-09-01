import { Context } from "elysia";
import { User } from "lucia";

type Set = Context["set"];

export const authGuard = {
  beforeHandle(ctx: { set: Set; user?: User | null }) {
    if (!ctx.user) {
      return (ctx.set.status = "Unauthorized");
    }
  },
};

export const adminGuard = {
  beforeHandle(ctx: { set: Set; user?: User | null }) {
    if (!ctx.user || ctx.user.role !== "admin") {
      return (ctx.set.status = "Unauthorized");
    }
  },
};
