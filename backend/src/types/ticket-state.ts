export const ticketStates = ["pending", "confirmed", "used"] as const;
export type TicketState = (typeof ticketStates)[number];
