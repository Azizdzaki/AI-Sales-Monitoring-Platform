# Pijar Sekolah — Fase 1 Build Plan

## Setup
- [x] Init project Next.js (App Router, TS) mengikuti konvensi Inkubator-IT/template-nextjs
- [x] Setup Tailwind v4 + shadcn/ui + lucide-react
- [x] Setup Prisma, koneksi ke Supabase Postgres
- [x] Setup Supabase Auth (role: Presales, AM, Management)

## Data Layer
- [x] Prisma schema: User, School, FollowUp, Order, Activation (NPSN sebagai relation key)
- [x] Migration awal
- [x] Seed script: import 3 CSV dengan entity matching via NPSN
- [x] Verifikasi hasil seed: laporan jumlah baris berhasil dimatch vs orphan per sumber data
- [x] **CHECKPOINT: tampilkan schema Prisma final + struktur folder project + laporan hasil seed, tunggu approval saya sebelum lanjut ke Dashboard**

## Dashboard
- [x] Layout + navigasi (sidebar/topbar sesuai Figma)
- [x] Visualisasi funnel pipeline (Inisiasi → Sosialisasi → Proposal → Deal → Delivery → Reject)
- [x] Summary cards: total sekolah, breakdown per Witel/Regional
- [x] Filter Regional/Witel

## Sekolah (Schools)
- [x] List/table sekolah dengan search & filter (NPSN, nama, Witel, status)
- [x] Halaman detail sekolah: profil, status pipeline, status aktivasi, kontak
- [x] Tab riwayat follow-up dan riwayat order per sekolah


## Pipeline Sekolah
- [x] Detail posisi funnel per sekolah
- [x] Form update follow-up (status_fu, hasil_fu, status_product, kategori, status_portal)
- [x] Submit update ke DB via Server Action
- [x] Timeline riwayat perubahan status follow-up

## Polish
- [ ] Cek responsif (desktop-first sesuai PRD)
- [ ] Loading/empty/error state di semua halaman data
- [x] Proteksi akses berbasis role di route