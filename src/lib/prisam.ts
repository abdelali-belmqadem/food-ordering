import { Environments } from "@/constants/enums";
import { PrismaClient } from "@prisma/client";

// Prevent multiple instances of Prisma Client in development
// https://pris.ly/d/help/next-js-best-practices

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === Environments.DEV
       ? ["query", "error", "warn"]
       : ["error", "warn"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
