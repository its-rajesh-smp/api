import express from "express";
import { checkDBConnection } from "./config/db";
import { errorHandler, setupMiddlewares } from "./middlewares";
import { setupRoutes } from "./routes";

export const createApp = async () => {
  const app = express();
  await checkDBConnection();
  setupMiddlewares(app);
  setupRoutes(app);
  app.use(errorHandler);
  return app;
};
