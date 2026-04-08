import "server-only";
import { PrismaClient } from "@prisma/client";

import { neonConfig } from "@neondatabase/serverless"; 
import { PrismaNeon } from "@prisma/adapter-neon";
import ws from "ws";


neonConfig.webSocketConstructor = ws;

declare global {
  var prismaNeonInstance: PrismaClient | undefined;
}

const createPrismaClient = () => {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("🚨 DATABASE_URL is missing in your .env file!");
  }

  const adapter = new PrismaNeon({ connectionString });
  
  
  return new PrismaClient({ adapter });
};

export const db = globalThis.prismaNeonInstance || createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prismaNeonInstance = db;
}