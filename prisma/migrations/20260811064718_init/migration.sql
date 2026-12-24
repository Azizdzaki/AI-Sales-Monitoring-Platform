-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('PRESALES', 'AM', 'MANAGEMENT');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "role" "UserRole" NOT NULL,
    "witel" TEXT,
    "regional" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schools" (
    "npsn" TEXT NOT NULL,
    "schoolName" TEXT NOT NULL,
    "jenjang" TEXT,
    "regional" TEXT NOT NULL,
    "witel" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "schools_pkey" PRIMARY KEY ("npsn")
);

-- CreateTable
CREATE TABLE "follow_ups" (
    "id" TEXT NOT NULL,
    "npsn" TEXT NOT NULL,
    "picUserId" TEXT,
    "picName" TEXT NOT NULL,
    "fuDate" TIMESTAMP(3) NOT NULL,
    "week" TEXT NOT NULL,
    "regional" TEXT NOT NULL,
    "witel" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "customerPhone" TEXT NOT NULL,
    "statusFu" TEXT NOT NULL,
    "hasilFu" TEXT NOT NULL,
    "statusProduct" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "statusPortal" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "follow_ups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "orders" (
    "id" TEXT NOT NULL,
    "noOrder" TEXT NOT NULL,
    "npsn" TEXT NOT NULL,
    "agentClosed" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "orderDate" TIMESTAMP(3) NOT NULL,
    "orderTime" TEXT NOT NULL,
    "crmOrderType" TEXT NOT NULL,
    "segmen" TEXT NOT NULL,
    "customerName" TEXT NOT NULL,
    "jenjang" TEXT NOT NULL,
    "regional" TEXT NOT NULL,
    "witel" TEXT NOT NULL,
    "statusOrder" TEXT NOT NULL,
    "jenisPaket" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "activations" (
    "id" TEXT NOT NULL,
    "idAktivasi" TEXT NOT NULL,
    "npsn" TEXT NOT NULL,
    "tipeAktivasi" TEXT NOT NULL,
    "tanggalPengajuan" TIMESTAMP(3) NOT NULL,
    "tanggalBerakhir" TIMESTAMP(3),
    "periode" TEXT NOT NULL,
    "jumlahSiswa" INTEGER NOT NULL,
    "jumlahOrangTua" INTEGER NOT NULL,
    "jumlahGuru" INTEGER NOT NULL,
    "regional" TEXT NOT NULL,
    "witel" TEXT NOT NULL,
    "statusPembayaran" TEXT NOT NULL,
    "statusAktivasi" TEXT NOT NULL,
    "statusWfm" TEXT NOT NULL,
    "statusBimtek" TEXT NOT NULL,
    "nomorOrderWfm" TEXT,
    "tanggalOrderWfm" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "activations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "follow_ups_npsn_idx" ON "follow_ups"("npsn");

-- CreateIndex
CREATE UNIQUE INDEX "orders_noOrder_key" ON "orders"("noOrder");

-- CreateIndex
CREATE INDEX "orders_npsn_idx" ON "orders"("npsn");

-- CreateIndex
CREATE UNIQUE INDEX "activations_idAktivasi_key" ON "activations"("idAktivasi");

-- CreateIndex
CREATE INDEX "activations_npsn_idx" ON "activations"("npsn");

-- AddForeignKey
ALTER TABLE "follow_ups" ADD CONSTRAINT "follow_ups_npsn_fkey" FOREIGN KEY ("npsn") REFERENCES "schools"("npsn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "follow_ups" ADD CONSTRAINT "follow_ups_picUserId_fkey" FOREIGN KEY ("picUserId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "orders" ADD CONSTRAINT "orders_npsn_fkey" FOREIGN KEY ("npsn") REFERENCES "schools"("npsn") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "activations" ADD CONSTRAINT "activations_npsn_fkey" FOREIGN KEY ("npsn") REFERENCES "schools"("npsn") ON DELETE RESTRICT ON UPDATE CASCADE;
