// Phase 7 — Learning analytics & study profile data layer.
//
// New tables that record granular study activity and aggregate it into a
// premium-gated study profile. The downstream AI Study Flow writes into these.
import {
  pgTable,
  serial,
  integer,
  varchar,
  jsonb,
  date,
  timestamp,
  unique,
  index,
} from "drizzle-orm/pg-core";
import { usersTable, savedQuizzesTable } from "./existing";

/** One row per completed quiz attempt. */
export const quizResultsTable = pgTable(
  "quiz_results",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => usersTable.id, { onDelete: "cascade" })
      .notNull(),
    quizId: integer("quiz_id").references(() => savedQuizzesTable.id, {
      onDelete: "set null",
    }),
    topic: varchar("topic", { length: 120 }),
    quizType: varchar("quiz_type", { length: 40 }).default("mcq"),
    totalQuestions: integer("total_questions").notNull().default(0),
    correctAnswers: integer("correct_answers").notNull().default(0),
    scorePercent: integer("score_percent").notNull().default(0),
    durationSeconds: integer("duration_seconds").default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [
    index("quiz_results_user_id_idx").on(t.userId),
    index("quiz_results_created_at_idx").on(t.createdAt),
  ],
);

/** Running mastery per topic for a user (upserted as they study). */
export const learningProgressTable = pgTable(
  "learning_progress",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => usersTable.id, { onDelete: "cascade" })
      .notNull(),
    topic: varchar("topic", { length: 120 }).notNull(),
    masteryLevel: integer("mastery_level").notNull().default(0),
    questionsAttempted: integer("questions_attempted").notNull().default(0),
    questionsCorrect: integer("questions_correct").notNull().default(0),
    sessionsCount: integer("sessions_count").notNull().default(0),
    lastStudiedAt: timestamp("last_studied_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [
    unique("learning_progress_user_id_topic_key").on(t.userId, t.topic),
    index("learning_progress_user_id_idx").on(t.userId),
  ],
);

/** Daily snapshot of a user's activity, for progress-over-time charts. */
export const userPerformanceTable = pgTable(
  "user_performance",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => usersTable.id, { onDelete: "cascade" })
      .notNull(),
    date: date("date").notNull(),
    studyMinutes: integer("study_minutes").notNull().default(0),
    cardsReviewed: integer("cards_reviewed").notNull().default(0),
    quizzesTaken: integer("quizzes_taken").notNull().default(0),
    questionsAnswered: integer("questions_answered").notNull().default(0),
    questionsCorrect: integer("questions_correct").notNull().default(0),
    xpEarned: integer("xp_earned").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [
    unique("user_performance_user_id_date_key").on(t.userId, t.date),
    index("user_performance_user_id_idx").on(t.userId),
  ],
);

/** Premium-specific analytics events (file uploads, AI tool usage, etc.). */
export const premiumAnalyticsTable = pgTable(
  "premium_analytics",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .references(() => usersTable.id, { onDelete: "cascade" })
      .notNull(),
    eventType: varchar("event_type", { length: 60 }).notNull(),
    topic: varchar("topic", { length: 120 }),
    metadata: jsonb("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (t) => [
    index("premium_analytics_user_id_idx").on(t.userId),
    index("premium_analytics_event_type_idx").on(t.eventType),
  ],
);

export type QuizResult = typeof quizResultsTable.$inferSelect;
export type InsertQuizResult = typeof quizResultsTable.$inferInsert;
export type LearningProgress = typeof learningProgressTable.$inferSelect;
export type InsertLearningProgress = typeof learningProgressTable.$inferInsert;
export type UserPerformance = typeof userPerformanceTable.$inferSelect;
export type InsertUserPerformance = typeof userPerformanceTable.$inferInsert;
export type PremiumAnalytics = typeof premiumAnalyticsTable.$inferSelect;
export type InsertPremiumAnalytics = typeof premiumAnalyticsTable.$inferInsert;
