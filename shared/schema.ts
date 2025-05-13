import { pgTable, text, serial, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We're not using database for the calculator app, but we need to keep this schema
// file as it's required by the project structure.
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Calculator related schemas and types
export const calculatorSchema = z.object({
  units: z.enum(['inches', 'millimeters']),
  measurements: z.object({
    bibleWidth: z.number().min(0),
    textBlockHeight: z.number().min(0),
    spineThickness: z.number().min(0)
  }),
  settings: z.object({
    yappPercentage: z.number().min(0).max(100),
    useFixedYapp: z.boolean().default(false),
    fixedYappValue: z.number().min(0).optional(),
    foldoverPercentage: z.number().min(0).max(100),
    useFixedFoldover: z.boolean().default(false),
    fixedFoldoverValue: z.number().min(0).optional(),
    hingeAllowance: z.boolean(),
    hingeAllowanceValue: z.number().min(0).default(0),
    fudgeFactor: z.boolean(),
    numberOfRibs: z.number().int().min(0)
  })
});

export type CalculatorData = z.infer<typeof calculatorSchema>;
