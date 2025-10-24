import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Agent types for the multi-agent debate system
export type AgentType = "engineer" | "visionary" | "economist" | "ethical_guardian";

export const agentConfigs = {
  engineer: {
    name: "Engineer",
    color: "blue",
    description: "Technical feasibility expert",
    icon: "CircuitBoard",
  },
  visionary: {
    name: "Visionary",
    color: "purple",
    description: "Innovation strategist",
    icon: "Lightbulb",
  },
  economist: {
    name: "Economist",
    color: "green",
    description: "Cost-effectiveness analyst",
    icon: "TrendingUp",
  },
  ethical_guardian: {
    name: "Ethical Guardian",
    color: "amber",
    description: "Social impact advisor",
    icon: "Shield",
  },
} as const;

// Debate sessions
export const debates = pgTable("debates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  challenge: text("challenge").notNull(),
  status: varchar("status", { length: 20 }).notNull().default("in_progress"), // in_progress, completed
  currentRound: integer("current_round").notNull().default(1),
  totalRounds: integer("total_rounds").notNull().default(3),
  synthesis: text("synthesis"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Messages in debates
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  debateId: varchar("debate_id").notNull().references(() => debates.id),
  agentType: varchar("agent_type", { length: 20 }).notNull(), // engineer, visionary, economist, ethical_guardian
  content: text("content").notNull(),
  round: integer("round").notNull(),
  order: integer("order").notNull(), // order within the round
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Zod schemas for validation
export const insertDebateSchema = createInsertSchema(debates).pick({
  challenge: true,
  totalRounds: true,
}).extend({
  challenge: z.string().min(10, "Challenge must be at least 10 characters"),
  totalRounds: z.number().min(1).max(5).optional().default(3),
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  debateId: true,
  agentType: true,
  content: true,
  round: true,
  order: true,
});

// TypeScript types
export type InsertDebate = z.infer<typeof insertDebateSchema>;
export type Debate = typeof debates.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

// Frontend display types
export interface DebateWithMessages extends Debate {
  messages: Message[];
}

export interface AgentConfig {
  name: string;
  color: string;
  description: string;
  icon: string;
}
