-- AlterTable
ALTER TABLE "schools" ADD COLUMN     "assignedUserId" TEXT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "phone" TEXT;

-- CreateIndex
CREATE INDEX "schools_assignedUserId_idx" ON "schools"("assignedUserId");

-- AddForeignKey
ALTER TABLE "schools" ADD CONSTRAINT "schools_assignedUserId_fkey" FOREIGN KEY ("assignedUserId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
