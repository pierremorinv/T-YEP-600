import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { initFormats } from "./utils/formats";
import { error } from "./error";
import { cors } from "./cors";
import { userController } from "./service/user";
import { menuItemController } from "./service/menu-item";
import { studentOfficeController } from "./service/student-office";
import { postController } from "./service/post";
import { voteController } from "./service/vote";
import { eventController } from "./service/event";
import { likeEventController } from "./service/like-events";
import { ticketOptionController } from "./service/ticket-option";
import { ticketController } from "./service/ticket";

initFormats();

export const app = new Elysia()
  .use(cors())
  .use(error())
  .use(swagger())
  .use(eventController())
  .use(likeEventController())
  .use(studentOfficeController())
  .use(userController())
  .use(menuItemController())
  .use(postController())
  .use(voteController())
  .use(ticketOptionController())
  .use(ticketController())
  .get("/ping", () => "pong")
  .listen(3000);

console.log(`DMA is running at ${app.server?.hostname}:${app.server?.port}`);
