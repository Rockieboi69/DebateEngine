import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertDebateSchema } from "@shared/schema";
import { startDebate, runDebateRound } from "./lib/debate-orchestrator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Create a new debate
  app.post("/api/debates", async (req, res) => {
    try {
      const result = insertDebateSchema.safeParse(req.body);
      
      if (!result.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: result.error.flatten() 
        });
      }

      const debate = await storage.createDebate(result.data);

      // Start the debate asynchronously (don't await)
      startDebate(debate.id).catch((error) => {
        console.error(`Error running debate ${debate.id}:`, error);
      });

      res.json(debate);
    } catch (error) {
      console.error("Error creating debate:", error);
      res.status(500).json({ error: "Failed to create debate" });
    }
  });

  // Get a specific debate with messages
  app.get("/api/debates/:id", async (req, res) => {
    try {
      const debate = await storage.getDebateWithMessages(req.params.id);
      
      if (!debate) {
        return res.status(404).json({ error: "Debate not found" });
      }

      res.json(debate);
    } catch (error) {
      console.error("Error fetching debate:", error);
      res.status(500).json({ error: "Failed to fetch debate" });
    }
  });

  // Get all debates
  app.get("/api/debates", async (req, res) => {
    try {
      const debates = await storage.getAllDebates();
      res.json(debates);
    } catch (error) {
      console.error("Error fetching debates:", error);
      res.status(500).json({ error: "Failed to fetch debates" });
    }
  });

  // Trigger next round manually (for testing/debugging)
  app.post("/api/debates/:id/advance", async (req, res) => {
    try {
      const debate = await storage.getDebate(req.params.id);
      
      if (!debate) {
        return res.status(404).json({ error: "Debate not found" });
      }

      if (debate.status === "completed") {
        return res.status(400).json({ error: "Debate already completed" });
      }

      const nextRound = debate.currentRound + 1;
      
      if (nextRound > debate.totalRounds) {
        return res.status(400).json({ error: "All rounds completed" });
      }

      // Run next round asynchronously
      runDebateRound(debate.id, nextRound).catch((error) => {
        console.error(`Error running round ${nextRound}:`, error);
      });

      res.json({ message: "Next round started", round: nextRound });
    } catch (error) {
      console.error("Error advancing debate:", error);
      res.status(500).json({ error: "Failed to advance debate" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
