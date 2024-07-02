import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { userService } from "./services/user";
import { menuItemService } from "./services/menu-item";
import { initFormats } from "./utils/formats";

initFormats();

export const app = new Elysia()
  .use(swagger())
  .use(userService())
  .use(menuItemService())
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
