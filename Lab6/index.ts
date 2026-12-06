import type { Express, Request, Response } from "express";
import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";

export default function Lab6(app: Express) {
  app.get(
    ["/lab6/status", "lab6/connection"],
    (_req: Request, res: Response) => {
      res.json({
        mongo: mongoose.connection.readyState === 1,
        database: mongoose.connection.name || "not connected",
        host: mongoose.connection.host || "not connected",
        note: process.env.DATABASE_CONNECTION_STRING
          ? "DATABASE_CONNECTION_STRING is set."
          : "DATABASE_CONNECTION_STRING is not set (using the localhost fallback).",
      });
    },
  );
  TodoRoutes(app);
}
