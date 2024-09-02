export const currencies = ["EUR", "USD"] as const;
export type Currency = (typeof currencies)[number];


export default interface Ticket {
  name: string;
  currency: Currency;
  price: string;
  stock: number;
  eventId: number;
}
