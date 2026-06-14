// Schema definitions for the platform's pre-existing tables.
//
// These tables were originally created via raw SQL by earlier tasks while the
// Drizzle schema was empty. They are declared here EXACTLY as they exist in the
// database so that `drizzle-kit push` stays purely additive (it only needs to
// create the new analytics tables in ./analytics.ts) and never proposes a
// destructive change to an existing table.
import { sql } from "drizzle-orm";
import {
  pgTable,
  serial,
  integer,
  varchar,
  text,
  jsonb,
  boolean,
  real,
  date,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique("users_email_key"),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: varchar("role", { length: 20 }).default("user"),
  avatarUrl: varchar("avatar_url", { length: 500 }),
  bio: text("bio"),
  xp: integer("xp").default(0),
  level: integer("level").default(1),
  streak: integer("streak").default(0),
  lastStreakDate: date("last_streak_date"),
  isVerified: boolean("is_verified").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  lastLogin: timestamp("last_login", { withTimezone: true }),
  premiumPlan: varchar("premium_plan", { length: 20 }),
  premiumExpiresAt: timestamp("premium_expires_at"),
});

export const flashcardDecksTable = pgTable("flashcard_decks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  topic: varchar("topic", { length: 100 }),
  color: varchar("color", { length: 30 }).default("gold"),
  cardCount: integer("card_count").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const flashcardsTable = pgTable("flashcards", {
  id: serial("id").primaryKey(),
  deckId: integer("deck_id").references(() => flashcardDecksTable.id),
  userId: integer("user_id").references(() => usersTable.id),
  front: text("front").notNull(),
  back: text("back").notNull(),
  hint: text("hint"),
  difficulty: integer("difficulty").default(0),
  easeFactor: real("ease_factor").default(2.5),
  intervalDays: integer("interval_days").default(1),
  nextReview: date("next_review").default(sql`CURRENT_DATE`),
  reviewCount: integer("review_count").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const forumPostsTable = pgTable("forum_posts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content").notNull(),
  tags: varchar("tags", { length: 200 }),
  upvotes: integer("upvotes").default(0),
  replyCount: integer("reply_count").default(0),
  isPinned: boolean("is_pinned").default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const forumRepliesTable = pgTable("forum_replies", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").references(() => forumPostsTable.id),
  userId: integer("user_id").references(() => usersTable.id),
  content: text("content").notNull(),
  upvotes: integer("upvotes").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const studySessionsTable = pgTable("study_sessions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  sessionType: varchar("session_type", { length: 50 }),
  durationMinutes: integer("duration_minutes").default(0),
  cardsReviewed: integer("cards_reviewed").default(0),
  xpEarned: integer("xp_earned").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  // Phase 7 extensions to enrich study sessions for learning analytics.
  topic: varchar("topic", { length: 120 }),
  accuracyPercent: integer("accuracy_percent"),
});

export const userAchievementsTable = pgTable(
  "user_achievements",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => usersTable.id),
    badgeId: varchar("badge_id", { length: 60 }).notNull(),
    achievedAt: timestamp("achieved_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [unique("user_achievements_user_id_badge_id_key").on(t.userId, t.badgeId)],
);

export const savedQuizzesTable = pgTable("saved_quizzes", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id),
  title: varchar("title", { length: 200 }),
  content: jsonb("content").notNull(),
  topic: varchar("topic", { length: 100 }),
  questionCount: integer("question_count").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const analyticsEventsTable = pgTable("analytics_events", {
  id: serial("id").primaryKey(),
  sessionId: varchar("session_id", { length: 64 }),
  page: varchar("page", { length: 500 }),
  referrer: varchar("referrer", { length: 500 }),
  userAgent: text("user_agent"),
  ip: varchar("ip", { length: 64 }),
  deviceType: varchar("device_type", { length: 20 }).default("unknown"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const adminSessionsTable = pgTable("admin_sessions", {
  id: serial("id").primaryKey(),
  token: varchar("token", { length: 128 }).notNull().unique("admin_sessions_token_key"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).default(
    sql`now() + '24:00:00'::interval`,
  ),
});

export const contactSubmissionsTable = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  locale: varchar("locale", { length: 4 }).default("en"),
  ip: varchar("ip", { length: 64 }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const discountCodesTable = pgTable("discount_codes", {
  id: serial("id").primaryKey(),
  code: varchar("code", { length: 30 }).notNull().unique("discount_codes_code_key"),
  discountPercent: integer("discount_percent").notNull(),
  plan: varchar("plan", { length: 20 }).notNull().default("monthly"),
  usedBy: integer("used_by").references(() => usersTable.id),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").defaultNow(),
});
