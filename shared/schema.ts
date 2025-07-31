import { z } from "zod";
import { pgTable, text, varchar, decimal, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { sql } from "drizzle-orm";

export const calculations = pgTable("calculations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // 'sip' | 'swp'
  inputs: text("inputs").notNull(), // JSON string of calculation inputs
  results: text("results").notNull(), // JSON string of calculation results
  createdAt: timestamp("created_at").default(sql`now()`),
});

// SIP calculation schemas
export const sipInputSchema = z.object({
  monthlyAmount: z.number().min(500, "Minimum monthly amount is ₹500"),
  annualRate: z.number().min(1).max(50, "Annual rate must be between 1% and 50%"),
  years: z.number().min(1).max(50, "Investment period must be between 1 and 50 years"),
  months: z.number().min(0).max(11, "Additional months must be between 0 and 11"),
});

export const sipResultSchema = z.object({
  totalInvested: z.number(),
  totalReturns: z.number(),
  finalAmount: z.number(),
  yearlyBreakdown: z.array(z.object({
    year: z.number(),
    invested: z.number(),
    returns: z.number(),
    balance: z.number(),
  })),
});

// SWP calculation schemas
export const swpInputSchema = z.object({
  initialCorpus: z.number().min(10000, "Minimum corpus is ₹10,000"),
  withdrawalAmount: z.number().min(100, "Minimum withdrawal is ₹100"),
  frequency: z.enum(["monthly", "quarterly", "annually"]),
  annualRate: z.number().min(1).max(50, "Annual rate must be between 1% and 50%"),
});

export const swpResultSchema = z.object({
  totalDuration: z.string(),
  totalWithdrawn: z.number(),
  depletionPoint: z.number(), // years until depletion
  yearlyBreakdown: z.array(z.object({
    year: z.number(),
    withdrawn: z.number(),
    balance: z.number(),
    isDepletionYear: z.boolean(),
  })),
});

export const insertCalculationSchema = createInsertSchema(calculations).pick({
  type: true,
  inputs: true,
  results: true,
});

export type SipInput = z.infer<typeof sipInputSchema>;
export type SipResult = z.infer<typeof sipResultSchema>;
export type SwpInput = z.infer<typeof swpInputSchema>;
export type SwpResult = z.infer<typeof swpResultSchema>;
export type InsertCalculation = z.infer<typeof insertCalculationSchema>;
export type Calculation = typeof calculations.$inferSelect;
