import knex, { Knex } from "knex";
import { Model } from "objection";
import { knexConfig } from "../../knexfile";

export const db: Knex = knex(knexConfig.development);
Model.knex(db);

export const checkDBConnection = async () => {
  try {
    console.log("Running database migrations...");

    await db.migrate.latest();

    console.log("Database migrations completed");

    await db.raw("SELECT 1");

    console.log("Database health check passed");
  } catch (error) {
    console.error("Error connecting to database:", error);
  }
};
