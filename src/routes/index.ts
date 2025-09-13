import { authenticate } from "@/middlewares/auth";
import { Express } from "express";
import authRouter from "./auth";
import { health } from "./health";
import meRouter from "./me";
import { routeNotFound } from "./routeNotFound";

export const setupRoutes = (app: Express) => {
  app.get("/health", health);
  app.use("/auth", authRouter);
  app.use("/me", authenticate, meRouter);
  app.use(routeNotFound);
};
