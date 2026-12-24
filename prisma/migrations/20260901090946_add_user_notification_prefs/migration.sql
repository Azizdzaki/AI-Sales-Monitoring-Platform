-- AlterTable
ALTER TABLE "users" ADD COLUMN     "notifyEmail" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "notifyWeeklyRecap" BOOLEAN NOT NULL DEFAULT false;
