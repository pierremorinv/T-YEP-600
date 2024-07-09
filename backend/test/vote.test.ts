import { afterAll, describe, expect, it } from "bun:test";
import { treaty } from "@elysiajs/eden";
import { app } from "../src/index";
import { newUserSession } from "./auth-utils";

const api = treaty(app);
const [sessionHeaders, cleanDb] = await newUserSession();

let vote = { postId: 1, optionIndex: 0 };
