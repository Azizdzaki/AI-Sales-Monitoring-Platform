import { readFileSync } from "fs";
import { join } from "path";
import { parse } from "csv-parse/sync";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const seedDir = join(__dirname, "seed-data");

function readCsv(filename: string): Record<string, string>[] {
  const raw = readFileSync(join(seedDir, filename), "utf-8");
  return parse(raw, { columns: true, skip_empty_lines: true });
}

function parseDmyDate(dd: string, mm: string, yy: string): Date {
  return new Date(Number(yy), Number(mm) - 1, Number(dd));
}

function parseIsoDate(s: string): Date | null {
  if (!s || s.trim() === "") return null;
  return new Date(s);
}

// Prisma Client mengharapkan NAMA CONSTANT enum (mis. "REG_1"), bukan nilai
// mentah CSV yang di-@map (mis. "REG-1") — @map hanya berlaku di level
// database, bukan di level Prisma Client API. Map di bawah menerjemahkan
// nilai CSV mentah ke nama constant sesuai definisi di schema.prisma.
function buildEnumMap(pairs: [string, string][]): Record<string, string> {
  return Object.fromEntries(pairs);
}

function mapEnum(map: Record<string, string>, raw: string, fieldLabel: string): string {
  const value = map[raw?.trim()];
  if (!value) {
    throw new Error(`Nilai "${raw}" tidak dikenali untuk ${fieldLabel} (tidak ada di enum)`);
  }
  return value;
}

const ENUM_STATUS_FU = buildEnumMap([
  ["Respon", "RESPON"],
  ["Tidak Respon", "TIDAK_RESPON"],
  ["Closes", "CLOSES"],
]);
const ENUM_STATUS_PRODUCT = buildEnumMap([
  ["1. Inisiasi", "INISIASI"],
  ["2. Sosialisasi", "SOSIALISASI"],
  ["3. Proposal", "PROPOSAL"],
  ["4. Deal", "DEAL"],
  ["5. Delivery", "DELIVERY"],
  ["6. Reject", "REJECT"],
  ["7. Recurring", "RECURRING"],
  ["8. Others", "OTHERS"],
]);
const ENUM_KATEGORI = buildEnumMap([
  ["LOP", "LOP"],
  ["Free", "FREE"],
  ["Paid", "PAID"],
]);
const ENUM_STATUS_PORTAL = buildEnumMap([
  ["Belum Terdaftar", "BELUM_TERDAFTAR"],
  ["Sudah Aktif", "SUDAH_AKTIF"],
  ["Proses Aktivasi", "PROSES_AKTIVASI"],
  ["Tunggu Order", "TUNGGU_ORDER"],
  ["Kedaluwarsa", "KEDALUWARSA"],
]);
const ENUM_CHANNEL = buildEnumMap([
  ["SCONE/FABD", "SCONE_FABD"],
  ["NCX/BIMA", "NCX_BIMA"],
  ["My Indibiz", "MY_INDIBIZ"],
]);
const ENUM_CRM_ORDER_TYPE = buildEnumMap([
  ["New Install", "NEW_INSTALL"],
  ["Resume", "RESUME"],
  ["Modify", "MODIFY"],
]);
const ENUM_STATUS_ORDER = buildEnumMap([
  ["Complete", "COMPLETE"],
  ["Startwork", "STARTWORK"],
  ["CANCEL", "CANCEL"],
  ["DOES NOT EXIST", "DOES_NOT_EXIST"],
]);
const ENUM_JENIS_PAKET = buildEnumMap([
  ["Pijar Sekolah Flatrate with Connectivity", "FLATRATE_CONNECTIVITY"],
  ["Pijar Sekolah Flatrate with Standalone", "FLATRATE_STANDALONE"],
  ["PIJAR SEKOLAH On Cloud", "ON_CLOUD"],
  ["Tidak Ada Keterangan", "TIDAK_ADA_KETERANGAN"],
]);
const ENUM_JENJANG = buildEnumMap([
  ["SD/MI", "SD_MI"],
  ["SMP/MTS", "SMP_MTS"],
  ["SMA/MA", "SMA_MA"],
  ["SMK/MAK", "SMK_MAK"],
]);
const ENUM_TIPE_AKTIVASI = buildEnumMap([
  ["Prepaid", "PREPAID"],
  ["Postpaid", "POSTPAID"],
  ["Uji Coba Gratis", "UJI_COBA_GRATIS"],
]);
const ENUM_STATUS_PEMBAYARAN = buildEnumMap([
  ["Dibayar", "DIBAYAR"],
  ["Proses Tagihan", "PROSES_TAGIHAN"],
  ["Free", "FREE"],
]);
const ENUM_STATUS_AKTIVASI = buildEnumMap([
  ["Belum Diproses", "BELUM_DIPROSES"],
  ["Sudah Aktif", "SUDAH_AKTIF"],
  ["Proses Aktivasi", "PROSES_AKTIVASI"],
  ["Tunggu Order", "TUNGGU_ORDER"],
  ["Kedaluwarsa", "KEDALUWARSA"],
]);
const ENUM_STATUS_WFM = buildEnumMap([
  ["Complete", "COMPLETE"],
  ["Startwork", "STARTWORK"],
  ["Non-WFM", "NON_WFM"],
]);
const ENUM_STATUS_BIMTEK = buildEnumMap([
  ["Sudah Sosialisasi", "SUDAH_SOSIALISASI"],
  ["Sudah BIMTEK", "SUDAH_BIMTEK"],
  ["Selesai", "SELESAI"],
  ["Belum Sosialisasi", "BELUM_SOSIALISASI"],
]);
const ENUM_REGIONAL = buildEnumMap([
  ["DWS (BUD)", "DWS_BUD"],
  ["DGS (BUD)", "DGS_BUD"],
  ["DSS (BUD)", "DSS_BUD"],
  ["DPS (BUD)", "DPS_BUD"],
  ["REG-1", "REG_1"],
  ["REG-2", "REG_2"],
  ["REG-3", "REG_3"],
  ["REG-4", "REG_4"],
  ["REG-5", "REG_5"],
  ["Other", "OTHER"],
]);
const ENUM_WITEL = buildEnumMap([
  ["Aceh", "ACEH"],
  ["Sumut", "SUMUT"],
  ["Riau", "RIAU"],
  ["Sumbar Jambi", "SUMBAR_JAMBI"],
  ["Sumbagsel", "SUMBAGSEL"],
  ["Lampung Bengkulu", "LAMPUNG_BENGKULU"],
  ["Banten", "BANTEN"],
  ["Jakarta Inner", "JAKARTA_INNER"],
  ["Jakarta Centrum", "JAKARTA_CENTRUM"],
  ["Jakarta Outer", "JAKARTA_OUTER"],
  ["Bekasi Karawang", "BEKASI_KARAWANG"],
  ["Bandung", "BANDUNG"],
  ["Priangan Timur", "PRIANGAN_TIMUR"],
  ["Suramadu", "SURAMADU"],
  ["Jatim Timur", "JATIM_TIMUR"],
  ["Jatim Barat", "JATIM_BARAT"],
  ["Bali", "BALI"],
  ["Nusa Tenggara", "NUSA_TENGGARA"],
  ["Semarang Jateng Utara", "SEMARANG_JATENG_UTARA"],
  ["Yogya Jateng Selatan", "YOGYA_JATENG_SELATAN"],
  ["Solo Jateng Timur", "SOLO_JATENG_TIMUR"],
  ["Balikpapan", "BALIKPAPAN"],
  ["Sulbagsel", "SULBAGSEL"],
  ["Sulbagteng", "SULBAGTENG"],
  ["Sumalut", "SUMALUT"],
  ["Papua", "PAPUA"],
  ["Papua Barat", "PAPUA_BARAT"],
  ["Kalbar", "KALBAR"],
  ["Kalselteng", "KALSELTENG"],
  ["Kaltimtara", "KALTIMTARA"],
]);

type Report = {
  total: number;
  inserted: number;
  orphans: { row: number; reason: string }[];
};

function newReport(total: number): Report {
  return { total, inserted: 0, orphans: [] };
}

async function main() {
  console.log("Membaca CSV seed data...\n");
  const followUpRows = readCsv("data-follow-up.csv");
  const orderRows = readCsv("data-order.csv");
  const activationRows = readCsv("data-aktivasi.csv");

  // --- 1. School: kumpulkan dari ketiga sumber, NPSN sebagai kunci ---
  const schoolMap = new Map<
    string,
    { npsn: string; schoolName: string; jenjang?: string; regional: string; witel: string }
  >();

  for (const row of followUpRows) {
    const npsn = row["NPSN"]?.trim();
    if (!npsn) continue;
    if (!schoolMap.has(npsn)) {
      schoolMap.set(npsn, {
        npsn,
        schoolName: row["Nama Sekolah"],
        regional: row["Regional"],
        witel: row["Witel"],
      });
    }
  }
  for (const row of orderRows) {
    const npsn = row["NPSN"]?.trim();
    if (!npsn) continue;
    const existing = schoolMap.get(npsn);
    if (existing) {
      existing.jenjang = row["Jenjang"];
    } else {
      schoolMap.set(npsn, {
        npsn,
        schoolName: row["Customer Name"],
        jenjang: row["Jenjang"],
        regional: row["Regional"],
        witel: row["Witel"],
      });
    }
  }
  for (const row of activationRows) {
    const npsn = row["NPSN"]?.trim();
    if (!npsn) continue;
    if (!schoolMap.has(npsn)) {
      schoolMap.set(npsn, {
        npsn,
        schoolName: row["Nama Sekolah"],
        regional: row["Regional"],
        witel: row["Witel"],
      });
    }
  }

  const schoolReport = newReport(schoolMap.size);
  console.log(`Seeding ${schoolMap.size} School...`);
  for (const school of schoolMap.values()) {
    try {
      await prisma.school.upsert({
        where: { npsn: school.npsn },
        update: {},
        create: {
          npsn: school.npsn,
          schoolName: school.schoolName,
          jenjang: school.jenjang ? (mapEnum(ENUM_JENJANG, school.jenjang, "jenjang") as any) : null,
          regional: mapEnum(ENUM_REGIONAL, school.regional, "regional") as any,
          witel: mapEnum(ENUM_WITEL, school.witel, "witel") as any,
        },
      });
      schoolReport.inserted++;
    } catch (err) {
      schoolReport.orphans.push({
        row: 0,
        reason: `NPSN ${school.npsn}: ${String((err as Error)?.message ?? err).split("\n")[0]}`,
      });
    }
  }

  // --- 2. FollowUp ---
  const fuReport = newReport(followUpRows.length);
  console.log(`Seeding ${followUpRows.length} FollowUp...`);
  for (let i = 0; i < followUpRows.length; i++) {
    const row = followUpRows[i];
    const npsn = row["NPSN"]?.trim();
    if (!npsn || !schoolMap.has(npsn)) {
      fuReport.orphans.push({ row: i + 2, reason: `NPSN "${npsn}" tidak ditemukan di School` });
      continue;
    }
    try {
      await prisma.followUp.create({
        data: {
          npsn,
          picName: row["PIC"],
          fuDate: parseDmyDate(row["DD"], row["MM"], row["YY"]),
          week: row["Week"],
          regional: mapEnum(ENUM_REGIONAL, row["Regional"], "regional") as any,
          witel: mapEnum(ENUM_WITEL, row["Witel"], "witel") as any,
          customerName: row["Nama Pelanggan"],
          customerPhone: row["Tlfn Pelanggan"],
          statusFu: mapEnum(ENUM_STATUS_FU, row["Status Fu"], "statusFu") as any,
          hasilFu: row["Hasil FU"],
          statusProduct: mapEnum(ENUM_STATUS_PRODUCT, row["Status (Product)"], "statusProduct") as any,
          kategori: mapEnum(ENUM_KATEGORI, row["Kategori"], "kategori") as any,
          statusPortal: mapEnum(ENUM_STATUS_PORTAL, row["Status Portal"], "statusPortal") as any,
        },
      });
      fuReport.inserted++;
    } catch (err) {
      fuReport.orphans.push({ row: i + 2, reason: String((err as Error)?.message ?? err).split("\n")[0] });
    }
  }

  // --- 3. Order ---
  const orderReport = newReport(orderRows.length);
  console.log(`Seeding ${orderRows.length} Order...`);
  for (let i = 0; i < orderRows.length; i++) {
    const row = orderRows[i];
    const npsn = row["NPSN"]?.trim();
    if (!npsn || !schoolMap.has(npsn)) {
      orderReport.orphans.push({ row: i + 2, reason: `NPSN "${npsn}" tidak ditemukan di School` });
      continue;
    }
    try {
      await prisma.order.create({
        data: {
          noOrder: row["No order"],
          npsn,
          agentClosed: row["Agent Closed"],
          channel: mapEnum(ENUM_CHANNEL, row["Channel"], "channel") as any,
          orderDate: parseDmyDate(row["Tanggal"], row["Bulan"], row["Tahun"]),
          orderTime: row["Jam masuk Order"],
          crmOrderType: mapEnum(ENUM_CRM_ORDER_TYPE, row["CRM Order Type"], "crmOrderType") as any,
          segmen: row["Segmen"],
          customerName: row["Customer Name"],
          jenjang: mapEnum(ENUM_JENJANG, row["Jenjang"], "jenjang") as any,
          regional: mapEnum(ENUM_REGIONAL, row["Regional"], "regional") as any,
          witel: mapEnum(ENUM_WITEL, row["Witel"], "witel") as any,
          statusOrder: mapEnum(ENUM_STATUS_ORDER, row["Status Order"], "statusOrder") as any,
          jenisPaket: mapEnum(ENUM_JENIS_PAKET, row["Jenis paket"], "jenisPaket") as any,
        },
      });
      orderReport.inserted++;
    } catch (err) {
      orderReport.orphans.push({ row: i + 2, reason: String((err as Error)?.message ?? err).split("\n")[0] });
    }
  }

  // --- 4. Activation ---
  const actReport = newReport(activationRows.length);
  console.log(`Seeding ${activationRows.length} Activation...`);
  for (let i = 0; i < activationRows.length; i++) {
    const row = activationRows[i];
    const npsn = row["NPSN"]?.trim();
    if (!npsn || !schoolMap.has(npsn)) {
      actReport.orphans.push({ row: i + 2, reason: `NPSN "${npsn}" tidak ditemukan di School` });
      continue;
    }
    try {
      await prisma.activation.create({
        data: {
          idAktivasi: row["ID Aktivasi"],
          npsn,
          tipeAktivasi: mapEnum(ENUM_TIPE_AKTIVASI, row["Tipe Aktivasi"], "tipeAktivasi") as any,
          tanggalPengajuan: parseIsoDate(row["Tanggal Pengajuan / Aktivasi"])!,
          tanggalBerakhir: parseIsoDate(row["Tanggal Berakhir"]),
          periode: row["Periode"],
          jumlahSiswa: Number(row["Jumlah Siswa"]),
          jumlahOrangTua: Number(row["Jumlah Orang Tua"]),
          jumlahGuru: Number(row["Jumlah Guru"]),
          regional: mapEnum(ENUM_REGIONAL, row["Regional"], "regional") as any,
          witel: mapEnum(ENUM_WITEL, row["Witel"], "witel") as any,
          statusPembayaran: mapEnum(ENUM_STATUS_PEMBAYARAN, row["Status Pembayaran"], "statusPembayaran") as any,
          statusAktivasi: mapEnum(ENUM_STATUS_AKTIVASI, row["Status Aktivasi"], "statusAktivasi") as any,
          statusWfm: mapEnum(ENUM_STATUS_WFM, row["Status WFM"], "statusWfm") as any,
          statusBimtek: mapEnum(ENUM_STATUS_BIMTEK, row["Status BIMTEK"], "statusBimtek") as any,
          nomorOrderWfm: row["Nomor Order WFM"] || null,
          tanggalOrderWfm: parseIsoDate(row["Tanggal Order WFM"]),
        },
      });
      actReport.inserted++;
    } catch (err) {
      actReport.orphans.push({ row: i + 2, reason: String((err as Error)?.message ?? err).split("\n")[0] });
    }
  }

  // --- Laporan akhir ---
  console.log("\n========== LAPORAN HASIL SEED ==========");
  const printReport = (name: string, r: Report) => {
    console.log(`\n${name}: ${r.inserted}/${r.total} berhasil, ${r.orphans.length} orphan/gagal`);
    if (r.orphans.length > 0) {
      for (const o of r.orphans.slice(0, 20)) {
        console.log(`  - baris ${o.row}: ${o.reason}`);
      }
      if (r.orphans.length > 20) {
        console.log(`  ... dan ${r.orphans.length - 20} lainnya`);
      }
    }
  };
  printReport("School", schoolReport);
  printReport("FollowUp", fuReport);
  printReport("Order", orderReport);
  printReport("Activation", actReport);
  console.log("\n=========================================\n");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
