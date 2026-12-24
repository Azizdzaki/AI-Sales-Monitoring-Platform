/*
  Warnings:

  - The `jenjang` column on the `schools` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `tipeAktivasi` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusPembayaran` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusAktivasi` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusWfm` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusBimtek` on the `activations` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusFu` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusProduct` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `kategori` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusPortal` on the `follow_ups` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `channel` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `crmOrderType` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `jenjang` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `statusOrder` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `jenisPaket` on the `orders` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "StatusFu" AS ENUM ('Respon', 'Tidak Respon', 'Closes');

-- CreateEnum
CREATE TYPE "StatusProduct" AS ENUM ('1. Inisiasi', '2. Sosialisasi', '3. Proposal', '4. Deal', '5. Delivery', '6. Reject');

-- CreateEnum
CREATE TYPE "Kategori" AS ENUM ('LOP', 'Free', 'Paid');

-- CreateEnum
CREATE TYPE "StatusPortal" AS ENUM ('Belum Terdaftar', 'Sudah Aktif', 'Proses Aktivasi', 'Tunggu Order', 'Kedaluwarsa');

-- CreateEnum
CREATE TYPE "Channel" AS ENUM ('SCONE/FABD', 'NCX/BIMA', 'My Indibiz');

-- CreateEnum
CREATE TYPE "CrmOrderType" AS ENUM ('New Install', 'Resume');

-- CreateEnum
CREATE TYPE "StatusOrder" AS ENUM ('Complete', 'Startwork', 'CANCEL');

-- CreateEnum
CREATE TYPE "JenisPaket" AS ENUM ('Pijar Sekolah Flatrate with Connectivity', 'Pijar Sekolah Flatrate with Standalone', 'PIJAR SEKOLAH On Cloud');

-- CreateEnum
CREATE TYPE "Jenjang" AS ENUM ('SD/MI', 'SMP/MTS', 'SMA/MA', 'SMK/MAK');

-- CreateEnum
CREATE TYPE "TipeAktivasi" AS ENUM ('Prepaid', 'Postpaid', 'Uji Coba Gratis');

-- CreateEnum
CREATE TYPE "StatusPembayaran" AS ENUM ('Dibayar', 'Proses Tagihan', 'Free');

-- CreateEnum
CREATE TYPE "StatusAktivasi" AS ENUM ('Belum Diproses', 'Sudah Aktif', 'Proses Aktivasi', 'Tunggu Order', 'Kedaluwarsa');

-- CreateEnum
CREATE TYPE "StatusWfm" AS ENUM ('Complete', 'Startwork', 'Non-WFM');

-- CreateEnum
CREATE TYPE "StatusBimtek" AS ENUM ('Sudah Sosialisasi', 'Sudah BIMTEK', 'Selesai', 'Belum Sosialisasi');

-- AlterTable
ALTER TABLE "activations" DROP COLUMN "tipeAktivasi",
ADD COLUMN     "tipeAktivasi" "TipeAktivasi" NOT NULL,
DROP COLUMN "statusPembayaran",
ADD COLUMN     "statusPembayaran" "StatusPembayaran" NOT NULL,
DROP COLUMN "statusAktivasi",
ADD COLUMN     "statusAktivasi" "StatusAktivasi" NOT NULL,
DROP COLUMN "statusWfm",
ADD COLUMN     "statusWfm" "StatusWfm" NOT NULL,
DROP COLUMN "statusBimtek",
ADD COLUMN     "statusBimtek" "StatusBimtek" NOT NULL;

-- AlterTable
ALTER TABLE "follow_ups" DROP COLUMN "statusFu",
ADD COLUMN     "statusFu" "StatusFu" NOT NULL,
DROP COLUMN "statusProduct",
ADD COLUMN     "statusProduct" "StatusProduct" NOT NULL,
DROP COLUMN "kategori",
ADD COLUMN     "kategori" "Kategori" NOT NULL,
DROP COLUMN "statusPortal",
ADD COLUMN     "statusPortal" "StatusPortal" NOT NULL;

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "channel",
ADD COLUMN     "channel" "Channel" NOT NULL,
DROP COLUMN "crmOrderType",
ADD COLUMN     "crmOrderType" "CrmOrderType" NOT NULL,
DROP COLUMN "jenjang",
ADD COLUMN     "jenjang" "Jenjang" NOT NULL,
DROP COLUMN "statusOrder",
ADD COLUMN     "statusOrder" "StatusOrder" NOT NULL,
DROP COLUMN "jenisPaket",
ADD COLUMN     "jenisPaket" "JenisPaket" NOT NULL;

-- AlterTable
ALTER TABLE "schools" DROP COLUMN "jenjang",
ADD COLUMN     "jenjang" "Jenjang";
