/*
  Warnings:

  - The `witel` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `regional` column on the `users` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `regional` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `witel` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `regional` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `witel` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `regional` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `witel` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `regional` on the `schools` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `witel` on the `schools` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "Regional" AS ENUM ('DWS (BUD)', 'DGS (BUD)', 'DSS (BUD)', 'DPS (BUD)', 'REG-1', 'REG-2', 'REG-3', 'REG-4', 'REG-5', 'Other');

-- CreateEnum
CREATE TYPE "Witel" AS ENUM ('Aceh', 'Sumut', 'Riau', 'Sumbar Jambi', 'Sumbagsel', 'Lampung Bengkulu', 'Banten', 'Jakarta Inner', 'Jakarta Centrum', 'Jakarta Outer', 'Bekasi Karawang', 'Bandung', 'Priangan Timur', 'Suramadu', 'Jatim Timur', 'Jatim Barat', 'Bali', 'Nusa Tenggara', 'Semarang Jateng Utara', 'Yogya Jateng Selatan', 'Solo Jateng Timur', 'Balikpapan', 'Sulbagsel', 'Sulbagteng', 'Sumalut', 'Papua', 'Papua Barat', 'Kalbar', 'Kalselteng', 'Kaltimtara');

-- AlterEnum
ALTER TYPE "CrmOrderType" ADD VALUE 'Modify';

-- AlterEnum
ALTER TYPE "JenisPaket" ADD VALUE 'Tidak Ada Keterangan';

-- AlterEnum
ALTER TYPE "StatusOrder" ADD VALUE 'DOES NOT EXIST';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "StatusProduct" ADD VALUE '7. Recurring';
ALTER TYPE "StatusProduct" ADD VALUE '8. Others';

-- AlterTable
ALTER TABLE "activations" DROP COLUMN "regional",
ADD COLUMN     "regional" "Regional" NOT NULL,
DROP COLUMN "witel",
ADD COLUMN     "witel" "Witel" NOT NULL;

-- AlterTable
ALTER TABLE "follow_ups" DROP COLUMN "regional",
ADD COLUMN     "regional" "Regional" NOT NULL,
DROP COLUMN "witel",
ADD COLUMN     "witel" "Witel" NOT NULL;

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "regional",
ADD COLUMN     "regional" "Regional" NOT NULL,
DROP COLUMN "witel",
ADD COLUMN     "witel" "Witel" NOT NULL;

-- AlterTable
ALTER TABLE "schools" DROP COLUMN "regional",
ADD COLUMN     "regional" "Regional" NOT NULL,
DROP COLUMN "witel",
ADD COLUMN     "witel" "Witel" NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "witel",
ADD COLUMN     "witel" "Witel",
DROP COLUMN "regional",
ADD COLUMN     "regional" "Regional";
