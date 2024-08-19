import { config } from "./config";
import Elysia from "elysia";
import { cors as elysiaCors } from "@elysiajs/cors";

export function cors() {
  const app = new Elysia({ name: "cors" }).use(config);
  const origin = app.decorator.config.FRONTEND_URL;

  return app.use(elysiaCors({ origin }));
}
