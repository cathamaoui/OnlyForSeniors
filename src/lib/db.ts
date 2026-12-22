import "server-only";
import { PrismaClient } from "@prisma/client";

const globalDb = globalThis as unknown as { ofsPrisma?: PrismaClient };
export const prisma = globalDb.ofsPrisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalDb.ofsPrisma = prisma;
