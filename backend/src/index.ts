import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { userController } from "./services/user";
import { menuItemController } from "./services/menu-item";
import { initFormats } from "./utils/formats";
import { studentOfficeService } from "./services/student-office";
import { studentOffice } from "./schema";

initFormats();
export const app = new Elysia()
  .use(swagger())
  .use(userController())
  .use(menuItemController())
  .use(studentOfficeService())
  .get("/", () => "Hello World")

  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
