# Pijar Sekolah — AI Sales Monitoring Platform

Platform web internal untuk memantau penjualan produk **Pijar Sekolah** ke sekolah-sekolah: dari prospek, follow-up, order, sampai aktivasi dan risiko berhenti berlangganan (churn). Dipakai oleh tim Presales, Account Manager (AM), dan Management.

> **Status:** Fase 1 (Dashboard, Pipeline, Sekolah, Performa & Insight, Daftar Akun). Data bawaan adalah **data contoh**, bukan data penjualan sebenarnya.

## Daftar Isi

1. [Tujuan](#tujuan)
2. [Fitur](#fitur)
3. [Role dan Hak Akses](#role-dan-hak-akses)
4. [Panduan Penggunaan per Role](#panduan-penggunaan-per-role)
5. [Tech Stack](#tech-stack)
6. [Instalasi dan Menjalankan](#instalasi-dan-menjalankan)
7. [Environment Variables](#environment-variables)
8. [Deploy ke Vercel](#deploy-ke-vercel)
9. [Struktur Proyek](#struktur-proyek)
10. [Model Data](#model-data)
11. [Aturan dan Informasi Penting](#aturan-dan-informasi-penting)
12. [Pemecahan Masalah](#pemecahan-masalah)
13. [Dokumen Proyek](#dokumen-proyek)

## Tujuan

Aplikasi ini menjawab empat pertanyaan tim sales:

- Sekolah mana yang sedang didekati, dan sudah sampai tahap mana di funnel penjualan?
- Siapa yang menangani sekolah itu, dan seberapa produktif setiap sales dibanding targetnya?
- Sekolah mana yang masa langganannya hampir habis dan berisiko churn?
- Berapa sekolah yang sudah aktif, per Regional dan Witel?

Data dulunya tersebar di spreadsheet (Follow Up, Order, Aktivasi). Platform ini menyatukannya dalam satu tampilan, dengan **NPSN** (nomor pokok sekolah nasional) sebagai kunci penghubung.

## Fitur

| Halaman | Alamat | Isi |
|---|---|---|
| Dashboard | `/dashboard` | Ringkasan jumlah sekolah, funnel pipeline, kartu peringatan churn, aktivitas terbaru, tren sekolah aktif, rincian per Regional dan Witel. Filter Regional, Witel, PIC, dan tanggal. Tombol tambah aktivitas. |
| Pipeline | `/pipeline` | Papan kanban: Prospek, Sosialisasi, Bimtek, Deal, Aktif. Ringkasan funnel, filter, dan dialog ubah status. |
| Sekolah | `/sekolah` | Tabel sekolah dengan pencarian (NPSN, nama), filter, paginasi, dan tombol Tambah Sekolah. |
| Detail Sekolah | `/sekolah/[npsn]` | Kartu kontak, pipeline, order, dan aktivasi. Tab riwayat follow-up, order, dan aktivasi berbentuk timeline. Dialog edit dan tambah order. |
| Performa & Insight | `/performa` | Tabel peringatan churn (dengan tombol WhatsApp), tabel performa per AM/Presales dengan pilihan bulan di tahun yang sama, kartu Performa Saya (juga dengan pilihan bulan), dan pengaturan target bulanan. |
| Daftar Akun | `/akun` | Khusus Management: tambah akun baru, ubah role, Regional, Witel, nama, dan telepon akun. |
| Autentikasi | `/login`, `/signup`, `/forgot-password`, `/reset-password` | Login, daftar, dan reset password lewat Supabase Auth. |
| Profil, Pengaturan, Bantuan, Notifikasi | topbar dan sidebar | Ubah nama dan telepon, preferensi notifikasi, FAQ, dan lonceng notifikasi. |

### Peringatan churn

Dihitung dari tanggal berakhir aktivasi, murni aturan tanggal (bukan AI):

| Risiko | Kondisi |
|---|---|
| Tinggi | Sudah lewat, atau sisa 7 hari atau kurang |
| Sedang | Sisa 8 sampai 30 hari |
| Rendah | Sisa 31 sampai 60 hari |

Di luar 60 hari, atau tanpa tanggal berakhir, sekolah tidak dianggap berisiko.

### Funnel penjualan

Delapan tahap: `1. Inisiasi`, `2. Sosialisasi`, `3. Proposal`, `4. Deal`, `5. Delivery`, `6. Reject`, `7. Recurring`, `8. Others`. Nilai ini diambil dari dropdown resmi di spreadsheet sumber.

### Belum tersedia

- Laporan otomatis (Automated Report Generation).
- AI Target Forecasting.
- Pengiriman email. Saklar Notifikasi Email dan Laporan Mingguan di menu Pengaturan baru **menyimpan pilihan**, belum mengirim apa pun.
- Log aktivitas dan data "Modul": tidak ada sumber datanya.

## Role dan Hak Akses

| Role | Peruntukan |
|---|---|
| **Presales** | Membuka prospek: mendekati sekolah, sosialisasi, dan penawaran. Akun yang mendaftar sendiri lewat `/signup` otomatis berstatus Presales. |
| **AM (Account Manager)** | Membawa sekolah dari penawaran sampai deal, aktivasi, dan perpanjangan. |
| **Management** | Memantau seluruh wilayah dan mengelola akun. |

| Aksi | Presales | AM | Management |
|---|---|---|---|
| Melihat semua data (semua Regional, Witel, sekolah) | Ya | Ya | Ya |
| Menambah sekolah baru | Ya | Ya | Ya |
| Mengedit sekolah yang ditugaskan padanya | Ya | Ya | Ya |
| Mengedit sekolah milik orang lain | Tidak | Tidak | Ya |
| Mengatur target bulanan sendiri | Ya | Ya | Ya |
| Mengatur target bulanan orang lain | Tidak | Tidak | Diizinkan server, tetapi belum ada tombolnya di tampilan |
| Mengubah nama dan telepon sendiri | Ya | Ya | Ya |
| Mengubah Regional dan Witel sendiri | Tidak | Tidak | Ya |
| Membuka Daftar Akun, menambah akun, mengubah role | Tidak | Tidak | Ya |

Catatan:

- Presales dan AM punya hak akses yang **sama persis** di kode. Perbedaannya hanya label dan pembagian kerja.
- Melihat data tidak dibatasi untuk role mana pun. Pembatasan hanya berlaku pada hak **mengedit** sekolah, dan dicek di server.
- Saat sekolah ditambahkan, sekolah itu otomatis ditugaskan ke akun yang menambahkannya.

## Panduan Penggunaan per Role

### Presales

1. **Masuk.** Daftar di `/signup` (atau minta Management membuatkan akun), lalu login di `/login`.
2. **Lengkapi profil.** Klik nama di pojok kanan atas, isi nama dan nomor telepon.
3. **Atur target bulanan.** Buka Performa & Insight, klik **Tambah Target**, isi Target Deal dan Target Follow Up.
4. **Cek harian.** Lihat ikon lonceng (sekolah tanpa follow-up lebih dari 14 hari, aktivasi "Tunggu Order" dan "Kedaluwarsa") dan Dashboard.
5. **Tambah sekolah prospek.** Menu Sekolah, **Tambah Sekolah**. Sekolah masuk tahap 1. Inisiasi dan menjadi tanggung jawab kamu.
6. **Catat follow-up.** Di Pipeline atau Detail Sekolah, klik **Update Aktivitas Follow Up**: status follow-up, hasil, tahap produk, kategori, status portal.
7. **Geser tahap.** Inisiasi, Sosialisasi, Proposal. Saat siap deal, serahkan ke AM sesuai alur tim.
8. **Tinjau performa.** Kartu Performa Saya menunjukkan target dan pencapaian bulan ini.

### AM (Account Manager)

1. **Login dan lengkapi profil** (nama, telepon).
2. **Atur target bulanan** di awal bulan.
3. **Pantau sekolah yang ditugaskan** lewat Pipeline dan Sekolah, lalu tindak lanjuti yang lama tidak disentuh.
4. **Dorong ke Proposal dan Deal** dengan memperbarui follow-up dan tahap produk.
5. **Catat order** di Detail Sekolah: channel, tipe order CRM, status order, jenis paket.
6. **Perbarui aktivasi**: tipe aktivasi, periode, jumlah siswa/guru/orang tua, status pembayaran, status aktivasi, WFM, BIMTEK.
7. **Tindak lanjuti risiko churn** tiap minggu: buka Peringatan Churn, klik **Hubungi** (WhatsApp), lalu catat hasilnya sebagai follow-up.
8. **Rapikan kontak sekolah** supaya nomor WhatsApp benar.

### Management

1. **Pantau Dashboard**: funnel, aktivitas terbaru, tren sekolah aktif, rincian per Regional dan Witel.
2. **Tambah akun baru.** Buka **Daftar Akun**, klik **Tambah Akun**, isi nama, email, password (tombol **Buat acak** tersedia), telepon, role (Presales atau Account Manager), serta Regional dan Witel bila perlu. Akun langsung aktif dan bisa dipakai login. Catat password dan berikan ke pemilik akun, karena password tidak bisa dilihat lagi.
3. **Atur role akun yang sudah ada.** Klik **Edit** pada akun. Akun Management dibuat dengan cara mengubah role akun yang sudah ada.
4. **Atur target tim** di awal bulan lewat Performa & Insight.
5. **Review performa mingguan** dan cari sales dengan follow-up rendah.
6. **Awasi pipeline dan churn**, lalu minta AM menindaklanjuti peringatan tingkat Tinggi.
7. **Koreksi data** sekolah milik siapa pun bila ada yang salah.

### Cara membaca performa

- **Tercapai (deal):** jumlah follow-up orang itu dengan tahap `4. Deal` atau `7. Recurring` pada bulan yang dipilih.
- **Follow Up:** jumlah semua follow-up orang itu pada bulan yang sama, dibanding Target Follow Up.
- **Status:** progress deal di bawah 70% adalah At Risk, 70% sampai 99% On Track, 100% atau lebih Tercapai.
- **Pilihan bulan:** tabel Performa per Account Manager membaca bulan berjalan secara bawaan. Pakai dropdown bulan di kanan atas tabel untuk melihat bulan lain di tahun yang sama. Kolom target ikut bulan yang dipilih.
- **Filter Rentang Tanggal** mengganti periode hitungan pencapaian. Targetnya mengikuti bulan awal rentang, atau bulan yang dipilih di dropdown.
- Data contoh hanya memuat follow-up Mei sampai awal September 2026, dengan target Agustus sampai Oktober 2026. Pilih bulan itu untuk melihat isinya.

## Tech Stack

- [Next.js](https://nextjs.org) 15 (App Router) dan React 18, TypeScript
- Tailwind CSS v4, shadcn/ui, Base UI, lucide-react (ikon SVG)
- Prisma ORM 5.22 dan PostgreSQL (Supabase)
- Supabase Auth (`@supabase/ssr`), akses dibedakan per role
- Rencana deploy: Vercel (aplikasi) dan Supabase (database dan auth)

## Instalasi dan Menjalankan

Prasyarat: **Node.js 20 atau lebih baru** (diuji dengan v22), npm, dan sebuah project Supabase.

```bash
# 1. Pasang dependensi
npm install

# 2. Buat file .env (lihat bagian Environment Variables)

# 3. Siapkan database
npx prisma generate
npx prisma migrate deploy
npm run db:seed        # opsional: mengisi data contoh

# 4. Jalankan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Pengguna yang belum login diarahkan ke halaman login.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Build produksi dan pengecekan TypeScript |
| `npm run start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |
| `npm run db:seed` | Mengimpor 3 CSV di `prisma/seed-data` ke database |

### Membuat akun pertama (Management)

Aplikasi tidak punya akun bawaan. Langkahnya:

1. Daftar lewat `/signup` (role awal pasti Presales).
2. Di Supabase, buka tabel `users`, ubah kolom `role` akun itu menjadi `MANAGEMENT`.
3. Login ulang. Menu **Daftar Akun** muncul, dan dari sana Management bisa menambah akun lain.

## Environment Variables

Simpan di file `.env` di akar proyek. File ini ada di `.gitignore`, **jangan pernah di-commit atau dibagikan**.

| Variabel | Sumber di Supabase | Keterangan |
|---|---|---|
| `DATABASE_URL` | Connect, Transaction pooler (port 6543) | Koneksi aplikasi. Tambahkan `?pgbouncer=true` di akhir. |
| `DIRECT_URL` | Connect, Session pooler atau Direct (port 5432) | Dipakai Prisma untuk migrasi. |
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings, API, Project URL | |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings, API, kunci anon | Aman dipakai di browser. |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings, API, kunci service_role | **Rahasia.** Dipakai server untuk membuat akun dari menu Daftar Akun. |
| `NEXT_PUBLIC_SITE_URL` | Isi sendiri | Contoh: `http://localhost:3000`. Dipakai untuk link di email konfirmasi. |

## Deploy ke Vercel

1. Push kode ke GitHub, lalu impor repositori di Vercel. Pengaturan Build and Output dibiarkan bawaan. Skrip `postinstall` (`prisma generate`) membuat Prisma Client otomatis saat build.
2. Isi keenam environment variable dari bagian [Environment Variables](#environment-variables). Tandai `SUPABASE_SERVICE_ROLE_KEY` sebagai Sensitive. Isi `NEXT_PUBLIC_SITE_URL` dengan alamat Vercel, lalu deploy ulang bila alamatnya baru diketahui setelah deploy pertama.
3. Di bagian Optional Integrations, jangan tambahkan Supabase atau Prisma Postgres. Aplikasi memakai project Supabase yang sudah ada.
4. Di Supabase, buka Authentication, URL Configuration. Isi Site URL dengan alamat Vercel dan tambahkan `https://alamat-vercel-kamu/auth/callback` ke Redirect URLs.
5. Di Vercel, buka Settings, Functions, lalu pilih region Singapore (sin1) agar dekat dengan database.
6. Migrasi dan seed tidak dijalankan di Vercel. Lakukan dari komputer lokal ke database yang sama.

## Struktur Proyek

```
prisma/
  schema.prisma          Skema database (enum, model, relasi)
  migrations/            Riwayat migrasi
  seed.ts                Seed: impor CSV dan cocokkan lewat NPSN
  seed-data/             3 CSV contoh dan generate-csv.mjs
src/
  app/
    (app)/               Halaman yang butuh login
      dashboard/ pipeline/ sekolah/ performa/ akun/ profile/
    login/ signup/ forgot-password/ reset-password/ auth/
  components/
    ui/                  Komponen dasar (shadcn)
    dashboard/ pipeline/ sekolah/ performa/ akun/ layout/ shared/
  lib/
    auth.ts              Pengguna aktif dan aturan hak edit sekolah
    churn.ts             Aturan risiko churn
    enum-labels.ts       Label tampilan enum
    enum-maps.ts         Pemetaan nilai CSV ke enum Prisma
    supabase/            Klien server, browser, middleware, dan admin
middleware.ts            Menjaga sesi dan mengarahkan yang belum login
guideline-pijar-sekolah-monitoring/   Aturan kerja, rencana, dan keputusan
```

## Model Data

- **School** (kunci: NPSN): master sekolah, Regional, Witel, dan penanggung jawab.
- **FollowUp**: riwayat interaksi sales per sekolah (status follow-up, hasil, tahap produk, kategori, status portal).
- **Order**: transaksi order per sekolah.
- **Activation**: status aktivasi, pembayaran, WFM, BIMTEK, jumlah siswa/guru/orang tua, dan periode langganan.
- **User**: akun, role (`PRESALES`, `AM`, `MANAGEMENT`), Regional, Witel, preferensi notifikasi.
- **MonthlyTarget**: target deal dan follow-up per orang per bulan (satu per bulan).

## Aturan dan Informasi Penting

1. **NPSN adalah satu-satunya kunci penghubung** antara School, FollowUp, Order, dan Activation. Kolom "No Order" dan "Nomor Order WFM" formatnya berbeda dan tidak cocok, jadi **jangan dipakai** sebagai penghubung.
2. **Jumlah siswa dan lama berlangganan** berasal dari data Aktivasi, bukan dari Order.
3. **Nilai status wajib persis sama dengan sumber** (contoh: status follow-up hanya `Respon`, `Tidak Respon`, `Closes`). Enum di database memakai `@map`. Namun Prisma Client memakai **nama konstanta** (misalnya `REG_1`), bukan nilai mentah. Gunakan `src/lib/enum-maps.ts` untuk menerjemahkan.
4. **Data contoh bergantung waktu.** Tanggal di CSV dibuat relatif terhadap waktu `generate-csv.mjs` dijalankan. Setelah lama, filter "bulan ini" bisa kosong dan banyak sekolah tampak lewat masa langganan. Untuk menyegarkan: jalankan `node prisma/seed-data/generate-csv.mjs`, lalu hapus dan seed ulang tabel transaksi (FollowUp, Order, Activation). Jangan hapus tabel School.
5. **Hak edit dicek di server**, bukan hanya disembunyikan di tampilan.
6. **Akun baru dari menu Daftar Akun** dibuat lewat Supabase Admin API memakai `SUPABASE_SERVICE_ROLE_KEY`. Email langsung terkonfirmasi, tanpa email undangan.
7. **Keamanan:** jangan commit `.env`, jangan bagikan kunci service_role, dan jangan mengimpor `src/lib/supabase/admin.ts` dari komponen client.
8. **Login diminta ulang setiap server dinyalakan.** Tiap `npm run dev` atau `npm run start` membuat ID baru (`src/lib/boot.ts`). Sesi login lama di browser otomatis ditolak dan pengguna diarahkan ke `/login`. Hot reload saat mengedit kode tidak mengubah ID ini, jadi tidak perlu login ulang saat menyimpan file. Pengecekan ini **otomatis mati di Vercel**, karena di sana permintaan dilayani banyak instance dengan ID berbeda. Di platform lain, matikan dengan environment variable `REQUIRE_LOGIN_ON_RESTART=false`.
9. **Project Supabase gratis di-pause** otomatis bila lama tidak dipakai. Restore dari dashboard Supabase sebelum menjalankan aplikasi.
10. Versi Next.js ini bisa punya perbedaan dari yang umum diketahui. Baca `AGENTS.md` dan dokumen di `node_modules/next/dist/docs/` sebelum mengubah kode.

## Pemecahan Masalah

| Gejala | Yang dilakukan |
|---|---|
| `Can't reach database server` | Project Supabase kemungkinan di-pause. Restore di dashboard Supabase, lalu cek `DATABASE_URL` dan `DIRECT_URL`. |
| Tidak bisa login | Cek `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Setelah password diganti, logout dan login ulang. |
| Perubahan `.env` tidak terbaca | Hentikan `npm run dev` (`Ctrl+C`), lalu jalankan lagi. |
| Halaman error atau 404 aneh | Jangan jalankan dua server dev sekaligus. Hentikan semuanya, hapus folder `.next`, lalu `npm run dev`. |
| Tombol Tambah Akun gagal membuat akun | Pastikan `SUPABASE_SERVICE_ROLE_KEY` terisi, dan email belum terdaftar. |
| Dashboard kosong | Data contoh sudah basi. Lihat poin 4 di Aturan dan Informasi Penting. |

## Dokumen Proyek

Baca dokumen di `guideline-pijar-sekolah-monitoring/` sebelum berkontribusi. Isinya aturan kerja permanen proyek:

- `claude.md`: tech stack, aturan data, ruang lingkup, konvensi kode, dan Definition of Done.
- `prompt_plan.md`: daftar tugas dan progres.
- `decision.md`: catatan asumsi dan keputusan teknis.
