import { PrismaClient } from "@prisma/client";
import { cleanEnv } from "@/lib/env";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  // Bersihkan kutip/spasi pada DATABASE_URL (lihat src/lib/env.ts).
  datasourceUrl: cleanEnv(process.env.DATABASE_URL) || undefined,
});

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
