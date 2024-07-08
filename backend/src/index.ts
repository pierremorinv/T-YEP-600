import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { userController } from "./services/user";
import { menuItemController } from "./services/menu-item";
import { initFormats } from "./utils/formats";

initFormats();

export const app = new Elysia()
  .use(swagger())
  .use(userController())
  .use(menuItemController())
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
