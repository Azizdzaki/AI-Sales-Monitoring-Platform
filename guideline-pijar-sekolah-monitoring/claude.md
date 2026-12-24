# Pijar Sekolah — AI Sales Monitoring Platform

## Tech Stack
- Next.js 15 (App Router), TypeScript everywhere
- Tailwind CSS v4 + shadcn/ui + lucide-react (SVG icons only, no emoji)
- Prisma ORM + PostgreSQL (Supabase)
- SupaSbase Auth, role-based (Presales / AM / Management)
- Deploy target: Vercel (app) + Supabase (DB + Auth)

## Data Model Rules — WAJIB DIIKUTI
- NPSN adalah kunci relasi utama antara SCHOOLS, FOLLOW_UPS, ORDERS, ACTIVATIONS.
  JANGAN pakai "No Order" sebagai FK — kolom itu di Orders (format SC100...) dan
  di Activations (Nomor Order WFM, format WFM-YYYY-NPSN) sudah divalidasi TIDAK match sama sekali.
- Tabel ACTIVITY_LOGS belum ada sumber datanya. Jangan bangun fitur yang mengasumsikan data ini ada.
- jumlah_siswa dan lama_berlangganan berasal dari data Aktivasi, bukan dari Orders mentah.

## Scope Saat Ini (Fase 1) — BATASI DI SINI
Bangun HANYA: Dashboard, Sekolah (Schools), Pipeline Sekolah.
JANGAN bangun: Churn Early Warning/AI Alerts, Automated Report Generation, AI Target Forecasting.
Cukup buat folder/route placeholder kosong untuk itu, jangan diimplementasi.

## Konvensi Kode
- Functional components saja, tidak ada class component
- Server Components sebagai default; 'use client' hanya kalau butuh interaktivitas
- Data fetching lewat Prisma di Server Component/Route Handler, hindari client-side fetch bila bisa dihindari
- Form pakai Server Actions, bukan API routes, kecuali terpaksa
- Font: Geist Mono (sans), JetBrains Mono (mono) — sesuai PRD
- Tidak ada inline style — Tailwind utility class saja
- Komponen reusable di components/ui (konvensi shadcn), komponen fitur di components/{nama-fitur}
- Nilai status/enum harus persis sama dengan yang ada di CSV sumber (contoh: status_fu hanya boleh
  Respon / Tidak Respon / Closes) — jangan bikin varian label baru sendiri

## Definition of Done (berlaku untuk setiap task)
- `npm run build` sukses tanpa error TypeScript
- Halaman/fitur bisa diakses dan diuji manual di localhost
- Tidak ada data hardcoded — semua dari Prisma/DB
- State loading, empty, dan error sudah ditangani
- Setelah saya approve, buat git commit dengan pesan jelas sebelum lanjut ke task berikutnya

## Ekspektasi Kerja
- Setiap task di prompt_plan.md dikerjakan satu per satu, ditandai selesai, lalu berhenti dan tunggu saya tes
- Kalau ada asumsi yang terpaksa diambil karena requirement ambigu, catat di DECISIONS.md — jangan diam-diam menebak dan jangan hanya disebut di chat