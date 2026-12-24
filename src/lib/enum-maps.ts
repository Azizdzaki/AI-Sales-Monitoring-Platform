// Prisma Client mengharapkan NAMA CONSTANT enum (mis. "REG_1"), bukan nilai
// mentah yang di-@map (mis. "REG-1") — @map hanya berlaku di level database,
// bukan di level Prisma Client API. Map di bawah menerjemahkan nilai mentah
// (yang dipakai sebagai value di <select> HTML / form input) ke nama
// constant Prisma sebelum dipakai di query. Sumber kebenaran: prisma/schema.prisma.
//
// Dipakai oleh Server Actions form input. prisma/seed.ts punya salinan
// mandiri (bukan reuse file ini) karena berjalan di luar src/ dan tidak
// resolve path alias @/ dengan aman lewat tsx — duplikasi kecil ini sengaja,
// bukan lupa refactor.

export function buildEnumMap(pairs: [string, string][]): Record<string, string> {
  return Object.fromEntries(pairs);
}

export function mapEnum(map: Record<string, string>, raw: string, fieldLabel: string): string {
  const value = map[raw?.trim()];
  if (!value) {
    throw new Error(`Nilai "${raw}" tidak dikenali untuk ${fieldLabel} (tidak ada di enum)`);
  }
  return value;
}

export const ENUM_STATUS_FU = buildEnumMap([
  ["Respon", "RESPON"],
  ["Tidak Respon", "TIDAK_RESPON"],
  ["Closes", "CLOSES"],
]);
export const ENUM_STATUS_PRODUCT = buildEnumMap([
  ["1. Inisiasi", "INISIASI"],
  ["2. Sosialisasi", "SOSIALISASI"],
  ["3. Proposal", "PROPOSAL"],
  ["4. Deal", "DEAL"],
  ["5. Delivery", "DELIVERY"],
  ["6. Reject", "REJECT"],
  ["7. Recurring", "RECURRING"],
  ["8. Others", "OTHERS"],
]);
export const ENUM_KATEGORI = buildEnumMap([
  ["LOP", "LOP"],
  ["Free", "FREE"],
  ["Paid", "PAID"],
]);
export const ENUM_STATUS_PORTAL = buildEnumMap([
  ["Belum Terdaftar", "BELUM_TERDAFTAR"],
  ["Sudah Aktif", "SUDAH_AKTIF"],
  ["Proses Aktivasi", "PROSES_AKTIVASI"],
  ["Tunggu Order", "TUNGGU_ORDER"],
  ["Kedaluwarsa", "KEDALUWARSA"],
]);
export const ENUM_JENJANG = buildEnumMap([
  ["SD/MI", "SD_MI"],
  ["SMP/MTS", "SMP_MTS"],
  ["SMA/MA", "SMA_MA"],
  ["SMK/MAK", "SMK_MAK"],
]);
export const ENUM_TIPE_AKTIVASI = buildEnumMap([
  ["Prepaid", "PREPAID"],
  ["Postpaid", "POSTPAID"],
  ["Uji Coba Gratis", "UJI_COBA_GRATIS"],
]);
export const ENUM_STATUS_PEMBAYARAN = buildEnumMap([
  ["Dibayar", "DIBAYAR"],
  ["Proses Tagihan", "PROSES_TAGIHAN"],
  ["Free", "FREE"],
]);
export const ENUM_STATUS_AKTIVASI = buildEnumMap([
  ["Belum Diproses", "BELUM_DIPROSES"],
  ["Sudah Aktif", "SUDAH_AKTIF"],
  ["Proses Aktivasi", "PROSES_AKTIVASI"],
  ["Tunggu Order", "TUNGGU_ORDER"],
  ["Kedaluwarsa", "KEDALUWARSA"],
]);
export const ENUM_STATUS_WFM = buildEnumMap([
  ["Complete", "COMPLETE"],
  ["Startwork", "STARTWORK"],
  ["Non-WFM", "NON_WFM"],
]);
export const ENUM_STATUS_BIMTEK = buildEnumMap([
  ["Sudah Sosialisasi", "SUDAH_SOSIALISASI"],
  ["Sudah BIMTEK", "SUDAH_BIMTEK"],
  ["Selesai", "SELESAI"],
  ["Belum Sosialisasi", "BELUM_SOSIALISASI"],
]);
export const ENUM_CHANNEL = buildEnumMap([
  ["SCONE/FABD", "SCONE_FABD"],
  ["NCX/BIMA", "NCX_BIMA"],
  ["My Indibiz", "MY_INDIBIZ"],
]);
export const ENUM_CRM_ORDER_TYPE = buildEnumMap([
  ["New Install", "NEW_INSTALL"],
  ["Resume", "RESUME"],
  ["Modify", "MODIFY"],
]);
export const ENUM_STATUS_ORDER = buildEnumMap([
  ["Complete", "COMPLETE"],
  ["Startwork", "STARTWORK"],
  ["CANCEL", "CANCEL"],
  ["DOES NOT EXIST", "DOES_NOT_EXIST"],
]);
export const ENUM_JENIS_PAKET = buildEnumMap([
  ["Pijar Sekolah Flatrate with Connectivity", "FLATRATE_CONNECTIVITY"],
  ["Pijar Sekolah Flatrate with Standalone", "FLATRATE_STANDALONE"],
  ["PIJAR SEKOLAH On Cloud", "ON_CLOUD"],
  ["Tidak Ada Keterangan", "TIDAK_ADA_KETERANGAN"],
]);
