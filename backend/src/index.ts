import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { userService } from "./services/user";
import { initFormats } from "./utils/formats";

initFormats();

export const app = new Elysia().use(swagger()).use(userService()).listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
