// Generator data seed/dummy — BUKAN data produksi asli.
// Menghasilkan 3 CSV yang saling terhubung via NPSN, dengan nilai enum yang
// PERSIS sama dengan yang sudah divalidasi di prisma/schema.prisma.
// Deterministic (seeded random) supaya bisa dijalankan ulang dengan hasil sama.

import { writeFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));

// --- seeded RNG (mulberry32) supaya hasil reproducible ---
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rng = mulberry32(20260811);
const rand = () => rng();
const randInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const pick = (arr) => arr[randInt(0, arr.length - 1)];
const weightedPick = (pairs) => {
  const total = pairs.reduce((s, [, w]) => s + w, 0);
  let r = rand() * total;
  for (const [value, w] of pairs) {
    if (r < w) return value;
    r -= w;
  }
  return pairs[pairs.length - 1][0];
};

// --- referensi enum (nilai mentah, PERSIS sama dengan @map di schema.prisma) ---

const WITEL_TO_REGIONAL = {
  Aceh: "REG-1",
  Sumut: "REG-1",
  Riau: "REG-1",
  "Sumbar Jambi": "REG-1",
  Sumbagsel: "REG-1",
  "Lampung Bengkulu": "REG-1",
  Banten: "REG-2",
  "Jakarta Inner": "REG-2",
  "Jakarta Centrum": "REG-2",
  "Jakarta Outer": "REG-2",
  "Bekasi Karawang": "REG-2",
  Bandung: "REG-2",
  "Priangan Timur": "REG-2",
  Suramadu: "REG-3",
  "Jatim Timur": "REG-3",
  "Jatim Barat": "REG-3",
  Bali: "REG-3",
  "Nusa Tenggara": "REG-3",
  "Semarang Jateng Utara": "REG-3",
  "Yogya Jateng Selatan": "REG-3",
  "Solo Jateng Timur": "REG-3",
  Balikpapan: "REG-4",
  Kalbar: "REG-4",
  Kalselteng: "REG-4",
  Kaltimtara: "REG-4",
  Sulbagsel: "REG-5",
  Sulbagteng: "REG-5",
  Sumalut: "REG-5",
  Papua: "REG-5",
  "Papua Barat": "REG-5",
};
const WITELS = Object.keys(WITEL_TO_REGIONAL);

const JENJANG_PREFIX = {
  "SD/MI": ["SD Negeri", "SD Islam", "MI Nurul", "SDIT"],
  "SMP/MTS": ["SMP Negeri", "SMP Muhammadiyah", "MTs Negeri", "SMPIT"],
  "SMA/MA": ["SMA Negeri", "SMA Islam", "MA Negeri", "SMA Kristen"],
  "SMK/MAK": ["SMK Negeri", "SMK Muhammadiyah", "SMK Kristen", "MAK Negeri"],
};
const JENJANGS = ["SD/MI", "SMP/MTS", "SMA/MA", "SMK/MAK"];

const CITY_BY_WITEL = {
  Aceh: "Banda Aceh",
  Sumut: "Medan",
  Riau: "Pekanbaru",
  "Sumbar Jambi": "Padang",
  Sumbagsel: "Palembang",
  "Lampung Bengkulu": "Bandar Lampung",
  Banten: "Tangerang",
  "Jakarta Inner": "Jakarta Selatan",
  "Jakarta Centrum": "Jakarta Pusat",
  "Jakarta Outer": "Jakarta Timur",
  "Bekasi Karawang": "Bekasi",
  Bandung: "Bandung",
  "Priangan Timur": "Tasikmalaya",
  Suramadu: "Surabaya",
  "Jatim Timur": "Malang",
  "Jatim Barat": "Kediri",
  Bali: "Denpasar",
  "Nusa Tenggara": "Mataram",
  "Semarang Jateng Utara": "Semarang",
  "Yogya Jateng Selatan": "Yogyakarta",
  "Solo Jateng Timur": "Solo",
  Balikpapan: "Balikpapan",
  Kalbar: "Pontianak",
  Kalselteng: "Banjarmasin",
  Kaltimtara: "Samarinda",
  Sulbagsel: "Makassar",
  Sulbagteng: "Palu",
  Sumalut: "Manado",
  Papua: "Jayapura",
  "Papua Barat": "Manokwari",
};

const PIC_NAMES = ["Chris", "Ghani", "Ramdhan", "Kezia", "Khervin", "Nanda", "Ririn", "Rully", "Sarah", "Sherys", "Utari", "Trya", "Helmi", "Tegar", "Fredy", "Fiqih", "Rosa"];
const CUSTOMER_FIRST = ["Andi", "Budi", "Siti", "Rina", "Rahmat", "Dewi", "Agus", "Wahyu", "Fitri", "Eko", "Nur", "Yuli", "Hendra", "Lina", "Bambang", "Sri", "Joko", "Maya"];
const CUSTOMER_LAST = ["Wijaya", "Pratama", "Santoso", "Lestari", "Hidayat", "Kurniawan", "Saputra", "Anggraini", "Setiawan", "Rahayu"];

const STATUS_FU = ["Respon", "Tidak Respon", "Closes"];
const STATUS_PRODUCT_ORDER = [
  "1. Inisiasi",
  "2. Sosialisasi",
  "3. Proposal",
  "4. Deal",
  "5. Delivery",
  "6. Reject",
  "7. Recurring",
  "8. Others",
];
const KATEGORI = ["LOP", "Free", "Paid"];
const STATUS_PORTAL = ["Belum Terdaftar", "Sudah Aktif", "Proses Aktivasi", "Tunggu Order", "Kedaluwarsa"];

const CHANNEL = ["SCONE/FABD", "NCX/BIMA", "My Indibiz"];
const CRM_ORDER_TYPE = ["New Install", "Resume", "Modify"];
const STATUS_ORDER = ["Complete", "Startwork", "CANCEL", "DOES NOT EXIST"];
const JENIS_PAKET = [
  "Pijar Sekolah Flatrate with Connectivity",
  "Pijar Sekolah Flatrate with Standalone",
  "PIJAR SEKOLAH On Cloud",
  "Tidak Ada Keterangan",
];
const AGENTS = ["Helmi", "Tegar", "Fredy", "Fiqih", "Rosa"];

const TIPE_AKTIVASI = ["Prepaid", "Postpaid", "Uji Coba Gratis"];
const STATUS_PEMBAYARAN = ["Dibayar", "Proses Tagihan", "Free"];
const STATUS_AKTIVASI = ["Belum Diproses", "Sudah Aktif", "Proses Aktivasi", "Tunggu Order", "Kedaluwarsa"];
const STATUS_WFM = ["Complete", "Startwork", "Non-WFM"];
const STATUS_BIMTEK = ["Sudah Sosialisasi", "Sudah BIMTEK", "Selesai", "Belum Sosialisasi"];
const PERIODE_OPTIONS = ["1 bulan", "3 bulan", "6 bulan", "12 bulan", "24 bulan", "60 bulan"];

// --- CSV helpers ---
function toCsv(rows, headers) {
  const esc = (v) => {
    if (v === null || v === undefined) return "";
    const s = String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const lines = [headers.join(",")];
  for (const row of rows) {
    lines.push(headers.map((h) => esc(row[h])).join(","));
  }
  return lines.join("\n") + "\n";
}

function pad(n, len = 2) {
  return String(n).padStart(len, "0");
}

function randomDateBetween(start, end) {
  const t = start.getTime() + rand() * (end.getTime() - start.getTime());
  return new Date(t);
}

function fmtDate(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// --- 1. Generate Schools ---
const SCHOOL_COUNT = 150;
const usedNpsn = new Set();
function generateNpsn() {
  let npsn;
  do {
    npsn = String(randInt(10000000, 99999999));
  } while (usedNpsn.has(npsn));
  usedNpsn.add(npsn);
  return npsn;
}

const schools = [];
for (let i = 0; i < SCHOOL_COUNT; i++) {
  const witel = pick(WITELS);
  const regional = WITEL_TO_REGIONAL[witel];
  const jenjang = pick(JENJANGS);
  const prefix = pick(JENJANG_PREFIX[jenjang]);
  const city = CITY_BY_WITEL[witel];
  const npsn = generateNpsn();
  const schoolName = `${prefix} ${randInt(1, 30)} ${city}`;
  schools.push({ npsn, schoolName, jenjang, regional, witel, city });
}

// --- Tanggal relatif terhadap hari generator dijalankan (bukan tanggal fixed) ---
// supaya filter periode "Bulan Ini"/"Minggu Ini" di UI selalu punya data untuk
// ditampilkan, kapan pun seed ini dijalankan ulang.
const NOW = new Date();
function monthsAgo(n) {
  const d = new Date(NOW);
  d.setMonth(d.getMonth() - n);
  return d;
}

// --- 2. Generate Follow Ups (satu per sekolah, entry point funnel) ---
const followUps = [];
const fuStartDate = monthsAgo(3);
const fuEndDate = NOW;

for (const school of schools) {
  const statusProduct = weightedPick([
    ["1. Inisiasi", 30],
    ["2. Sosialisasi", 15],
    ["3. Proposal", 10],
    ["4. Deal", 15],
    ["5. Delivery", 15],
    ["6. Reject", 8],
    ["7. Recurring", 5],
    ["8. Others", 2],
  ]);
  const statusFu =
    statusProduct === "6. Reject"
      ? "Closes"
      : statusProduct === "1. Inisiasi"
      ? weightedPick([["Respon", 40], ["Tidak Respon", 50], ["Closes", 10]])
      : "Respon";
  const kategori = weightedPick([["LOP", 45], ["Free", 25], ["Paid", 30]]);
  const statusPortal = ["4. Deal", "5. Delivery", "7. Recurring"].includes(statusProduct)
    ? weightedPick([["Sudah Aktif", 50], ["Proses Aktivasi", 30], ["Tunggu Order", 20]])
    : statusProduct === "6. Reject"
    ? "Kedaluwarsa"
    : "Belum Terdaftar";

  const fuDate = randomDateBetween(fuStartDate, fuEndDate);
  const week = `Minggu ${randInt(1, 4)}`;
  const custFirst = pick(CUSTOMER_FIRST);
  const custLast = pick(CUSTOMER_LAST);

  const hasilFuByStatus = {
    Respon: "Follow up direspon, menunggu tindak lanjut selanjutnya",
    "Tidak Respon": "Follow up ke-1: tidak ada respon",
    Closes: statusProduct === "6. Reject" ? "Menolak, tidak melanjutkan" : "Deal disepakati",
  };

  followUps.push({
    "Nama Sekolah": school.schoolName,
    NPSN: school.npsn,
    PIC: pick(PIC_NAMES),
    DD: fuDate.getDate(),
    MM: fuDate.getMonth() + 1,
    YY: fuDate.getFullYear(),
    Week: week,
    Regional: school.regional,
    Witel: school.witel,
    "Nama Pelanggan": `${custFirst} ${custLast}`,
    "Tlfn Pelanggan": `628${randInt(100000000, 999999999)}`,
    "Status Fu": statusFu,
    "Hasil FU": hasilFuByStatus[statusFu] ?? "Follow up dalam proses",
    "Status (Product)": statusProduct,
    Kategori: kategori,
    "Status Portal": statusPortal,
  });

  school._statusProduct = statusProduct;
}

// --- 3. Generate Orders (hanya sekolah tahap Deal/Delivery/Recurring/Others) ---
const orders = [];
const orderStartDate = monthsAgo(2);
const orderEndDate = NOW;
let orderSeq = 1000;

const orderEligible = schools.filter((s) =>
  ["4. Deal", "5. Delivery", "6. Reject", "7. Recurring", "8. Others"].includes(s._statusProduct)
);

for (const school of orderEligible) {
  if (school._statusProduct === "6. Reject" && rand() > 0.15) continue; // sebagian kecil Reject sempat order lalu batal
  if (rand() > 0.85) continue; // sebagian kecil sekolah eligible belum sempat order

  const orderDate = randomDateBetween(orderStartDate, orderEndDate);
  const channel = pick(CHANNEL);
  const noOrderPrefix = channel === "SCONE/FABD" ? "SC" : channel === "NCX/BIMA" ? "1-" : "147";
  const noOrder = channel === "SCONE/FABD"
    ? `SC${1002240000 + orderSeq}`
    : channel === "NCX/BIMA"
    ? `1-${43000000000 + orderSeq}`
    : `${147000000 + orderSeq}`;
  orderSeq++;

  const statusOrder =
    school._statusProduct === "6. Reject"
      ? "CANCEL"
      : weightedPick([["Complete", 55], ["Startwork", 35], ["CANCEL", 5], ["DOES NOT EXIST", 5]]);

  orders.push({
    "Agent Closed": pick(AGENTS),
    Channel: channel,
    Tanggal: orderDate.getDate(),
    Bulan: orderDate.getMonth() + 1,
    Tahun: orderDate.getFullYear(),
    "Jam masuk Order": `${pad(randInt(7, 17))}:${pad(randInt(0, 59))}`,
    "CRM Order Type": pick(CRM_ORDER_TYPE),
    Segmen: "Edu",
    "No order": noOrder,
    NPSN: school.npsn,
    "Customer Name": school.schoolName,
    Jenjang: school.jenjang,
    Regional: school.regional,
    Witel: school.witel,
    "Status Order": statusOrder,
    "Jenis paket": pick(JENIS_PAKET),
  });

  school._hasOrder = true;
  school._orderStatusOrder = statusOrder;
}

// --- 4. Generate Activations (hanya sekolah dengan Order Complete/Startwork, atau trial gratis) ---
const activations = [];
const actStartDate = monthsAgo(6);
const actEndDate = NOW;
let bundlingSeq = 240000;
let pjrSeq = 1784800000;

for (const school of schools) {
  const eligibleForPaid =
    school._hasOrder && ["Complete", "Startwork"].includes(school._orderStatusOrder);
  const eligibleForTrial = !school._hasOrder && rand() < 0.25; // sebagian sekolah tanpa order tetap dapat trial gratis

  if (!eligibleForPaid && !eligibleForTrial) continue;

  const tipeAktivasi = eligibleForTrial
    ? "Uji Coba Gratis"
    : weightedPick([["Prepaid", 40], ["Postpaid", 60]]);

  const tanggalPengajuan = randomDateBetween(actStartDate, actEndDate);
  let periode;
  let tanggalBerakhir;
  if (tipeAktivasi === "Uji Coba Gratis") {
    periode = "1 bulan";
    tanggalBerakhir = new Date(tanggalPengajuan);
    tanggalBerakhir.setMonth(tanggalBerakhir.getMonth() + 1);
  } else {
    periode = pick(PERIODE_OPTIONS.slice(2)); // 6/12/24/60 bulan untuk prepaid/postpaid
    const months = parseInt(periode);
    tanggalBerakhir = new Date(tanggalPengajuan);
    tanggalBerakhir.setMonth(tanggalBerakhir.getMonth() + months);
  }

  const jumlahSiswa = randInt(150, 850);
  const jumlahOrangTua = Math.round(jumlahSiswa * (0.75 + rand() * 0.2));
  const jumlahGuru = randInt(12, 60);

  const idAktivasi =
    tipeAktivasi === "Uji Coba Gratis"
      ? `PJR-${pjrSeq++}`
      : `BUNDLING-${bundlingSeq++}`;

  const statusPembayaran =
    tipeAktivasi === "Uji Coba Gratis"
      ? "Free"
      : weightedPick([["Dibayar", 75], ["Proses Tagihan", 25]]);

  const statusAktivasi =
    statusPembayaran === "Proses Tagihan"
      ? weightedPick([["Tunggu Order", 60], ["Proses Aktivasi", 40]])
      : weightedPick([
          ["Sudah Aktif", 55],
          ["Proses Aktivasi", 20],
          ["Belum Diproses", 15],
          ["Kedaluwarsa", 10],
        ]);

  const statusWfm =
    statusAktivasi === "Sudah Aktif"
      ? "Complete"
      : statusAktivasi === "Belum Diproses"
      ? "Non-WFM"
      : "Startwork";

  const statusBimtek = weightedPick([
    ["Sudah Sosialisasi", 30],
    ["Sudah BIMTEK", 25],
    ["Selesai", 25],
    ["Belum Sosialisasi", 20],
  ]);

  const nomorOrderWfm = `WFM-${tanggalPengajuan.getFullYear()}-${school.npsn}`;
  const tanggalOrderWfm = new Date(tanggalPengajuan);
  tanggalOrderWfm.setDate(tanggalOrderWfm.getDate() - randInt(0, 3));

  activations.push({
    "Tipe Aktivasi": tipeAktivasi,
    "ID Aktivasi": idAktivasi,
    "Tanggal Pengajuan / Aktivasi": fmtDate(tanggalPengajuan),
    "Tanggal Berakhir": fmtDate(tanggalBerakhir),
    "Nama Sekolah": school.schoolName,
    NPSN: school.npsn,
    Periode: periode,
    "Jumlah Siswa": jumlahSiswa,
    "Jumlah Orang Tua": jumlahOrangTua,
    "Jumlah Guru": jumlahGuru,
    Regional: school.regional,
    Witel: school.witel,
    "Status Pembayaran": statusPembayaran,
    "Status Aktivasi": statusAktivasi,
    "Status WFM": statusWfm,
    "Status BIMTEK": statusBimtek,
    "Nomor Order WFM": nomorOrderWfm,
    "Tanggal Order WFM": fmtDate(tanggalOrderWfm),
  });
}

// --- Write CSVs ---
const outDir = __dirname;

writeFileSync(
  join(outDir, "data-follow-up.csv"),
  toCsv(followUps, [
    "Nama Sekolah",
    "NPSN",
    "PIC",
    "DD",
    "MM",
    "YY",
    "Week",
    "Regional",
    "Witel",
    "Nama Pelanggan",
    "Tlfn Pelanggan",
    "Status Fu",
    "Hasil FU",
    "Status (Product)",
    "Kategori",
    "Status Portal",
  ])
);

writeFileSync(
  join(outDir, "data-order.csv"),
  toCsv(orders, [
    "Agent Closed",
    "Channel",
    "Tanggal",
    "Bulan",
    "Tahun",
    "Jam masuk Order",
    "CRM Order Type",
    "Segmen",
    "No order",
    "NPSN",
    "Customer Name",
    "Jenjang",
    "Regional",
    "Witel",
    "Status Order",
    "Jenis paket",
  ])
);

writeFileSync(
  join(outDir, "data-aktivasi.csv"),
  toCsv(activations, [
    "Tipe Aktivasi",
    "ID Aktivasi",
    "Tanggal Pengajuan / Aktivasi",
    "Tanggal Berakhir",
    "Nama Sekolah",
    "NPSN",
    "Periode",
    "Jumlah Siswa",
    "Jumlah Orang Tua",
    "Jumlah Guru",
    "Regional",
    "Witel",
    "Status Pembayaran",
    "Status Aktivasi",
    "Status WFM",
    "Status BIMTEK",
    "Nomor Order WFM",
    "Tanggal Order WFM",
  ])
);

console.log(`Generated:`);
console.log(`  Schools (unique NPSN): ${schools.length}`);
console.log(`  Follow Ups: ${followUps.length}`);
console.log(`  Orders: ${orders.length}`);
console.log(`  Activations: ${activations.length}`);
