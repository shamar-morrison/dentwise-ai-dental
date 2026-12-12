// Prisma client for Cloudflare Workers.
// Uses Neon's HTTP driver: every query is a stateless fetch, so one shared
// client is safe across Worker requests (a socket-based pool would not be).
// The HTTP driver does not support transactions, so avoid $transaction and
// writes that return relations (create + include); query the relations separately.
import { PrismaNeonHTTP } from "@prisma/adapter-neon";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: new PrismaNeonHTTP(process.env.DATABASE_URL as string, {}),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    errorFormat: "pretty",
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
