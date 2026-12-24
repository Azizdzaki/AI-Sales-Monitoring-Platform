// Label tampilan untuk enum Regional & Witel — nilainya harus persis sama
// dengan @map di prisma/schema.prisma (nilai mentah CSV sumber).

export const ROLE_LABEL: Record<string, string> = {
  PRESALES: "Presales",
  AM: "Account Manager",
  MANAGEMENT: "Management",
};

export const REGIONAL_LABEL: Record<string, string> = {
  DWS_BUD: "DWS (BUD)",
  DGS_BUD: "DGS (BUD)",
  DSS_BUD: "DSS (BUD)",
  DPS_BUD: "DPS (BUD)",
  REG_1: "REG-1",
  REG_2: "REG-2",
  REG_3: "REG-3",
  REG_4: "REG-4",
  REG_5: "REG-5",
  OTHER: "Other",
};

export const STATUS_AKTIVASI_LABEL: Record<string, string> = {
  BELUM_DIPROSES: "Belum Diproses",
  SUDAH_AKTIF: "Sudah Aktif",
  PROSES_AKTIVASI: "Proses Aktivasi",
  TUNGGU_ORDER: "Tunggu Order",
  KEDALUWARSA: "Kedaluwarsa",
};

export const STATUS_PRODUCT_LABEL: Record<string, string> = {
  INISIASI: "1. Inisiasi",
  SOSIALISASI: "2. Sosialisasi",
  PROPOSAL: "3. Proposal",
  DEAL: "4. Deal",
  DELIVERY: "5. Delivery",
  REJECT: "6. Reject",
  RECURRING: "7. Recurring",
  OTHERS: "8. Others",
};

export const STATUS_FU_LABEL: Record<string, string> = {
  RESPON: "Respon",
  TIDAK_RESPON: "Tidak Respon",
  CLOSES: "Closes",
};

export const KATEGORI_LABEL: Record<string, string> = {
  LOP: "LOP",
  FREE: "Free",
  PAID: "Paid",
};

export const STATUS_PORTAL_LABEL: Record<string, string> = {
  BELUM_TERDAFTAR: "Belum Terdaftar",
  SUDAH_AKTIF: "Sudah Aktif",
  PROSES_AKTIVASI: "Proses Aktivasi",
  TUNGGU_ORDER: "Tunggu Order",
  KEDALUWARSA: "Kedaluwarsa",
};

export const TIPE_AKTIVASI_LABEL: Record<string, string> = {
  PREPAID: "Prepaid",
  POSTPAID: "Postpaid",
  UJI_COBA_GRATIS: "Uji Coba Gratis",
};

export const STATUS_PEMBAYARAN_LABEL: Record<string, string> = {
  DIBAYAR: "Dibayar",
  PROSES_TAGIHAN: "Proses Tagihan",
  FREE: "Free",
};

export const STATUS_WFM_LABEL: Record<string, string> = {
  COMPLETE: "Complete",
  STARTWORK: "Startwork",
  NON_WFM: "Non-WFM",
};

export const STATUS_BIMTEK_LABEL: Record<string, string> = {
  SUDAH_SOSIALISASI: "Sudah Sosialisasi",
  SUDAH_BIMTEK: "Sudah BIMTEK",
  SELESAI: "Selesai",
  BELUM_SOSIALISASI: "Belum Sosialisasi",
};

export const CHANNEL_LABEL: Record<string, string> = {
  SCONE_FABD: "SCONE/FABD",
  NCX_BIMA: "NCX/BIMA",
  MY_INDIBIZ: "My Indibiz",
};

export const CRM_ORDER_TYPE_LABEL: Record<string, string> = {
  NEW_INSTALL: "New Install",
  RESUME: "Resume",
  MODIFY: "Modify",
};

export const STATUS_ORDER_LABEL: Record<string, string> = {
  COMPLETE: "Complete",
  STARTWORK: "Startwork",
  CANCEL: "CANCEL",
  DOES_NOT_EXIST: "DOES NOT EXIST",
};

export const JENIS_PAKET_LABEL: Record<string, string> = {
  FLATRATE_CONNECTIVITY: "Pijar Sekolah Flatrate with Connectivity",
  FLATRATE_STANDALONE: "Pijar Sekolah Flatrate with Standalone",
  ON_CLOUD: "PIJAR SEKOLAH On Cloud",
  TIDAK_ADA_KETERANGAN: "Tidak Ada Keterangan",
};

export const JENJANG_LABEL: Record<string, string> = {
  SD_MI: "SD/MI",
  SMP_MTS: "SMP/MTS",
  SMA_MA: "SMA/MA",
  SMK_MAK: "SMK/MAK",
};

export const WITEL_LABEL: Record<string, string> = {
  ACEH: "Aceh",
  SUMUT: "Sumut",
  RIAU: "Riau",
  SUMBAR_JAMBI: "Sumbar Jambi",
  SUMBAGSEL: "Sumbagsel",
  LAMPUNG_BENGKULU: "Lampung Bengkulu",
  BANTEN: "Banten",
  JAKARTA_INNER: "Jakarta Inner",
  JAKARTA_CENTRUM: "Jakarta Centrum",
  JAKARTA_OUTER: "Jakarta Outer",
  BEKASI_KARAWANG: "Bekasi Karawang",
  BANDUNG: "Bandung",
  PRIANGAN_TIMUR: "Priangan Timur",
  SURAMADU: "Suramadu",
  JATIM_TIMUR: "Jatim Timur",
  JATIM_BARAT: "Jatim Barat",
  BALI: "Bali",
  NUSA_TENGGARA: "Nusa Tenggara",
  SEMARANG_JATENG_UTARA: "Semarang Jateng Utara",
  YOGYA_JATENG_SELATAN: "Yogya Jateng Selatan",
  SOLO_JATENG_TIMUR: "Solo Jateng Timur",
  BALIKPAPAN: "Balikpapan",
  SULBAGSEL: "Sulbagsel",
  SULBAGTENG: "Sulbagteng",
  SUMALUT: "Sumalut",
  PAPUA: "Papua",
  PAPUA_BARAT: "Papua Barat",
  KALBAR: "Kalbar",
  KALSELTENG: "Kalselteng",
  KALTIMTARA: "Kaltimtara",
};
