import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { calculatorSchema } from "@shared/schema";
import { calculateValues } from "../client/src/lib/utils/calculator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Add API routes for future calculator features
  // Currently, all calculations are done client-side
  
  app.get("/api/health", (req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  });

  // For potential future feature to save calculator presets
  app.post("/api/calculator/calculate", (req: Request, res: Response) => {
    try {
      const validatedData = calculatorSchema.parse(req.body);
      const calculatedValues = calculateValues(validatedData);
      
      res.status(200).json(calculatedValues);
    } catch (error) {
      res.status(400).json({ error: "Invalid input data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
