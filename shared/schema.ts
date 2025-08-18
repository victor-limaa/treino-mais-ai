import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  photoURL: text("photo_url"),
  accountType: varchar("account_type", { enum: ["atleta", "personal"] }).notNull().default("atleta"),
  firebaseUid: text("firebase_uid").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Exercise data structure
export const exercises = pgTable("exercises", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  bodyPart: text("body_part").notNull(),
  equipment: text("equipment").notNull(),
  gifUrl: text("gif_url"),
  target: text("target").notNull(),
  secondaryMuscles: jsonb("secondary_muscles").$type<string[]>(),
  instructions: jsonb("instructions").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Workout templates (user-created workout plans)
export const workoutTemplates = pgTable("workout_templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  estimatedDuration: integer("estimated_duration"), // in minutes
  level: varchar("level", { enum: ["iniciante", "intermediario", "avancado"] }).notNull().default("intermediario"),
  category: varchar("category", { enum: ["forca", "cardio", "flexibilidade", "peso_corporal"] }).notNull(),
  exercises: jsonb("exercises").$type<WorkoutExercise[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Workout sessions (actual workout executions)
export const workoutSessions = pgTable("workout_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().references(() => users.id),
  templateId: text("template_id").references(() => workoutTemplates.id),
  name: text("name").notNull(),
  startedAt: timestamp("started_at").notNull(),
  completedAt: timestamp("completed_at"),
  duration: integer("duration"), // actual duration in minutes
  exercises: jsonb("exercises").$type<WorkoutSessionExercise[]>(),
  notes: text("notes"),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Legacy workouts table (keeping for compatibility)
export const workouts = pgTable("workouts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  description: text("description"),
  duration: text("duration"),
  exerciseCount: text("exercise_count"),
  level: varchar("level", { enum: ["iniciante", "intermediario", "avancado"] }).notNull().default("intermediario"),
  category: varchar("category", { enum: ["forca", "cardio", "flexibilidade", "peso_corporal"] }).notNull(),
  isCompleted: boolean("is_completed").default(false),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userStats = pgTable("user_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull().references(() => users.id),
  totalWorkouts: text("total_workouts").default("0"),
  totalMinutes: text("total_minutes").default("0"),
  currentStreak: text("current_streak").default("0"),
  weeklyWorkouts: text("weekly_workouts").default("0"),
  weeklyMinutes: text("weekly_minutes").default("0"),
  weeklyCalories: text("weekly_calories").default("0"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Zod schemas for exercises
export const exerciseSchema = z.object({
  id: z.string(),
  name: z.string(),
  bodyPart: z.string(),
  equipment: z.string(),
  gifUrl: z.string().optional(),
  target: z.string(),
  secondaryMuscles: z.array(z.string()).optional(),
  instructions: z.array(z.string()).optional(),
});

export const workoutExerciseSchema = z.object({
  exerciseId: z.string(),
  exercise: exerciseSchema,
  sets: z.number().min(1),
  reps: z.number().min(1).optional(),
  weight: z.number().optional(),
  duration: z.number().optional(), // for time-based exercises (seconds)
  restTime: z.number().optional(), // rest between sets (seconds)
  notes: z.string().optional(),
});

export const workoutSessionExerciseSchema = workoutExerciseSchema.extend({
  completed: z.boolean().default(false),
  actualSets: z.array(z.object({
    reps: z.number().optional(),
    weight: z.number().optional(),
    duration: z.number().optional(),
    completed: z.boolean().default(false),
  })).optional(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertExerciseSchema = createInsertSchema(exercises).omit({
  createdAt: true,
});

export const insertWorkoutTemplateSchema = createInsertSchema(workoutTemplates).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertWorkoutSessionSchema = createInsertSchema(workoutSessions).omit({
  id: true,
  createdAt: true,
});

export const insertWorkoutSchema = createInsertSchema(workouts).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export const insertUserStatsSchema = createInsertSchema(userStats).omit({
  id: true,
  updatedAt: true,
});

// Type definitions
export type Exercise = z.infer<typeof exerciseSchema>;
export type WorkoutExercise = z.infer<typeof workoutExerciseSchema>;
export type WorkoutSessionExercise = z.infer<typeof workoutSessionExerciseSchema>;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type ExerciseDB = typeof exercises.$inferSelect;

export type InsertWorkoutTemplate = z.infer<typeof insertWorkoutTemplateSchema>;
export type WorkoutTemplate = typeof workoutTemplates.$inferSelect;

export type InsertWorkoutSession = z.infer<typeof insertWorkoutSessionSchema>;
export type WorkoutSession = typeof workoutSessions.$inferSelect;

export type InsertWorkout = z.infer<typeof insertWorkoutSchema>;
export type Workout = typeof workouts.$inferSelect;

export type InsertUserStats = z.infer<typeof insertUserStatsSchema>;
export type UserStats = typeof userStats.$inferSelect;
