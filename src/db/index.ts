import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import * as schema from "./schema";

// Create database client - local SQLite for development
const client = createClient({
  url: "file:./data/local.db",
});

// Export database instance with schema
export const db = drizzle(client, { schema });

// Export schema for easy access
export * from "./schema";
