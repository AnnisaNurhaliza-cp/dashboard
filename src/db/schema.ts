import { relations } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  text,
  timestamp
} from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
};

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  role: text("role").default("admin").notNull(),
  ...timestamps
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" })
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull(),
  updatedAt: timestamp("updated_at").notNull()
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at")
});

export const classPrograms = pgTable("class_programs", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  level: integer("level").notNull(),
  category: text("category", { enum: ["kids", "adult"] }).notNull(),
  focusArea: text("focus_area").notNull(),
  durationWeeks: integer("duration_weeks").default(12).notNull(),
  price: doublePrecision("price").notNull(),
  mode: text("mode", { enum: ["offline", "online", "hybrid"] }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps
});

export const schedules = pgTable("schedules", {
  id: text("id").primaryKey(),
  classProgramId: text("class_program_id")
    .notNull()
    .references(() => classPrograms.id, { onDelete: "cascade" }),
  dayOfWeek: text("day_of_week").notNull(),
  startTime: text("start_time").notNull(),
  endTime: text("end_time").notNull(),
  mode: text("mode", { enum: ["offline", "online", "hybrid"] }).notNull(),
  maxStudents: integer("max_students").default(15).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

export const registrations = pgTable(
  "registrations",
  {
    id: text("id")
      .$defaultFn(() => crypto.randomUUID())
      .primaryKey(),
    fullName: text("full_name").notNull(),
    whatsappNumber: text("whatsapp_number").notNull(),
    age: integer("age").notNull(),
    classProgramId: text("class_program_id")
      .notNull()
      .references(() => classPrograms.id),
    scheduleId: text("schedule_id")
      .notNull()
      .references(() => schedules.id),
    address: text("address").notNull(),
    status: text("status", {
      enum: ["pending", "confirmed", "cancelled"]
    })
      .default("pending")
      .notNull(),
    notes: text("notes"),
    ...timestamps
  },
  (table) => [index("registrations_status_idx").on(table.status)]
);

export const classProgramRelations = relations(classPrograms, ({ many }) => ({
  schedules: many(schedules),
  registrations: many(registrations)
}));

export const scheduleRelations = relations(schedules, ({ one, many }) => ({
  classProgram: one(classPrograms, {
    fields: [schedules.classProgramId],
    references: [classPrograms.id]
  }),
  registrations: many(registrations)
}));

export const registrationRelations = relations(registrations, ({ one }) => ({
  classProgram: one(classPrograms, {
    fields: [registrations.classProgramId],
    references: [classPrograms.id]
  }),
  schedule: one(schedules, {
    fields: [registrations.scheduleId],
    references: [schedules.id]
  })
}));
