import Elysia from "elysia";
import Stripe from "stripe";
import { config } from "./config";

export function stripe() {
  return new Elysia({ name: "stripe" }).use(config()).decorate(({ config }) => {
    const stripe = new Stripe(config.STRIPE_PUBLIC_API_KEY);
    return { stripe };
  });
}
