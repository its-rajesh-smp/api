import { db } from "@/config/db";
import { Request, Response } from "express";

export const health = async (_req: Request, res: Response) => {
  try {
    await db.raw("SELECT 1");
    return res.success("OK");
  } catch (error) {
    return res.error("Health check failed");
  }
};
