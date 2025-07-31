import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { sipInputSchema, swpInputSchema, insertCalculationSchema } from "@shared/schema";
import { calculateSIP, calculateSWP } from "../client/src/lib/calculations";

export async function registerRoutes(app: Express): Promise<Server> {
  // Calculate SIP
  app.post("/api/calculate/sip", async (req, res) => {
    try {
      const inputs = sipInputSchema.parse(req.body);
      const results = calculateSIP(inputs);
      
      // Save calculation to storage
      const calculation = await storage.createCalculation({
        type: "sip",
        inputs: JSON.stringify(inputs),
        results: JSON.stringify(results),
      });

      res.json({ inputs, results, id: calculation.id });
    } catch (error) {
      console.error("SIP calculation error:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Invalid input parameters" 
      });
    }
  });

  // Calculate SWP
  app.post("/api/calculate/swp", async (req, res) => {
    try {
      const inputs = swpInputSchema.parse(req.body);
      const results = calculateSWP(inputs);
      
      // Save calculation to storage
      const calculation = await storage.createCalculation({
        type: "swp",
        inputs: JSON.stringify(inputs),
        results: JSON.stringify(results),
      });

      res.json({ inputs, results, id: calculation.id });
    } catch (error) {
      console.error("SWP calculation error:", error);
      res.status(400).json({ 
        error: error instanceof Error ? error.message : "Invalid input parameters" 
      });
    }
  });

  // Get saved calculation
  app.get("/api/calculation/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const calculation = await storage.getCalculation(id);
      
      if (!calculation) {
        return res.status(404).json({ error: "Calculation not found" });
      }

      res.json({
        id: calculation.id,
        type: calculation.type,
        inputs: JSON.parse(calculation.inputs),
        results: JSON.parse(calculation.results),
        createdAt: calculation.createdAt,
      });
    } catch (error) {
      console.error("Get calculation error:", error);
      res.status(500).json({ error: "Failed to retrieve calculation" });
    }
  });

  // Get recent calculations
  app.get("/api/calculations/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const calculations = await storage.getRecentCalculations(limit);
      
      const formattedCalculations = calculations.map(calc => ({
        id: calc.id,
        type: calc.type,
        inputs: JSON.parse(calc.inputs),
        results: JSON.parse(calc.results),
        createdAt: calc.createdAt,
      }));

      res.json(formattedCalculations);
    } catch (error) {
      console.error("Get recent calculations error:", error);
      res.status(500).json({ error: "Failed to retrieve calculations" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
