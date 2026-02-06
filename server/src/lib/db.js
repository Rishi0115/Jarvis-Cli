import "dotenv/config";
import prismaPkg from "@prisma/client";
const { PrismaClient } = prismaPkg;

import { PrismaPg } from "@prisma/adapter-pg";
import pgPkg from "pg";
const { Pool } = pgPkg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }, // ✅ REQUIRED for Neon
});

const adapter = new PrismaPg(pool);

const globalForPrisma = globalThis;

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter,
    });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
