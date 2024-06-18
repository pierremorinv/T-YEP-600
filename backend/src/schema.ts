import { sql } from "drizzle-orm";
import {
  boolean,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const currency = pgEnum("currency", ["EUR", "USD"]);

export const user = pgTable("user", {
  id: serial("id").primaryKey(),
  login: text("login").notNull().unique(),
  email: text("email").notNull().unique(),
  schoolEmail: text("school_email").unique(),
  passwordHash: text("password_hash").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  phone: text("phone").notNull(),
  verified: boolean("verified").notNull().default(false),
  profilePictureUrl: text("profile_picture_url"),
  studentOfficeId: integer("student_office_id").references(
    () => studentOffice.id,
  ),
});

export const studentOffice = pgTable("student_office", {
  id: serial("id").primaryKey(),
  schoolName: text("school_name").notNull(),
  description: text("description"),
  profilePictureUrl: text("profile_picture_url"),
  coverPictureUrl: text("cover_picture_url"),
  domain: text("domain").notNull(),
});

export const event = pgTable("event", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  pictureUrl: text("picture_url").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  address: text("address"),
  draft: boolean("draft").notNull().default(false),
  studentOfficeId: integer("student_office_id")
    .notNull()
    .references(() => studentOffice.id),
});

export const likedEvents = pgTable(
  "liked_events",
  {
    userId: integer("user_id")
      .notNull()
      .references(() => user.id),
    eventId: integer("event_id")
      .notNull()
      .references(() => event.id),
  },
  (table) => ({
    userPostUniqueIndex: uniqueIndex("user_event_unique_index").on(
      table.userId,
      table.eventId,
    ),
  }),
);

export const ticketOption = pgTable("ticket_option", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  currency: currency("currency").notNull(),
  price: text("price").notNull(),
  stock: integer("stock"),
  eventId: integer("event_id")
    .notNull()
    .references(() => event.id),
});

export const ticket = pgTable("ticket", {
  uid: text("uid").notNull().unique(),
  userId: integer("user_id")
    .notNull()
    .references(() => user.id),
  ticketOptionId: integer("ticket_option_id")
    .notNull()
    .references(() => ticketOption.id),
  used: boolean("used").notNull().default(false),
});

export const menuItem = pgTable("menuItem", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  currency: currency("currency").notNull(),
  price: text("price").notNull(),
  pictureUrl: text("picture_url"),
  studentOfficeId: integer("student_office_id")
    .notNull()
    .references(() => studentOffice.id),
});

export const post = pgTable("post", {
  id: serial("id"),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdOn: timestamp("createdOn")
    .notNull()
    .default(sql`now()`),
  updatedOn: timestamp("updatedOn"),
  studentOfficeId: integer("student_office_id")
    .notNull()
    .references(() => studentOffice.id),
  pollOptions: text("pollOptions").array(),
});

export const vote = pgTable(
  "vote",
  {
    userId: integer("user_id")
      .notNull()
      .references(() => user.id),
    postId: integer("post_id")
      .notNull()
      .references(() => post.id),
    optionIndex: integer("option_index").notNull(),
  },
  (table) => ({
    userPostUniqueIndex: uniqueIndex("user_post_unique_index").on(
      table.userId,
      table.postId,
    ),
  }),
);
