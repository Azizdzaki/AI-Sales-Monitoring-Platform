import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";

// Setiap kali server dinyalakan (npm run dev / npm run start) dibuat ID baru.
// Login hanya berlaku untuk ID yang sedang berjalan, jadi sesi lama yang masih
// tersimpan di browser dianggap tidak sah dan pengguna diminta login lagi.
// globalThis dipakai supaya ID tidak berubah saat modul dimuat ulang oleh hot reload.
//
// Catatan: ID ini disimpan di memori satu proses. Cocok untuk satu server lokal.
// Kalau aplikasi dijalankan di beberapa instance (misalnya serverless di Vercel),
// tiap instance punya ID berbeda, sehingga pengecekan dimatikan di sana
// (lihat isBootCheckEnabled di bawah).
const globalForBoot = globalThis as unknown as { __appBootId?: string };
export const BOOT_ID = (globalForBoot.__appBootId ??= randomUUID());

export const BOOT_COOKIE = "app_boot";

export const BOOT_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: "lax" as const,
  path: "/",
  secure: process.env.NODE_ENV === "production",
  // Tanpa maxAge: cookie sesi, hilang juga saat browser ditutup.
};

// Pengecekan ini otomatis mati di Vercel (VERCEL=1), karena di sana permintaan
// dilayani banyak instance dengan ID berbeda dan pengguna akan terlempar ke login
// berulang kali. Di platform lain bisa dimatikan manual dengan
// REQUIRE_LOGIN_ON_RESTART=false.
export function isBootCheckEnabled() {
  if (process.env.VERCEL) return false;
  if (process.env.REQUIRE_LOGIN_ON_RESTART === "false") return false;
  return true;
}

// Memberi tanda bahwa login ini terjadi pada server yang sedang berjalan.
export async function markSessionForThisBoot() {
  if (!isBootCheckEnabled()) return;
  const cookieStore = await cookies();
  cookieStore.set(BOOT_COOKIE, BOOT_ID, BOOT_COOKIE_OPTIONS);
}

export async function isSessionFromThisBoot() {
  if (!isBootCheckEnabled()) return true;
  const cookieStore = await cookies();
  return cookieStore.get(BOOT_COOKIE)?.value === BOOT_ID;
}
