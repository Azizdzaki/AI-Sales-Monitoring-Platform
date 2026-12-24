import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";

// Setiap kali server dinyalakan (npm run dev / npm run start) dibuat ID baru.
// Login hanya berlaku untuk ID yang sedang berjalan, jadi sesi lama yang masih
// tersimpan di browser dianggap tidak sah dan pengguna diminta login lagi.
// globalThis dipakai supaya ID tidak berubah saat modul dimuat ulang oleh hot reload.
//
// Catatan: ID ini disimpan di memori satu proses. Cocok untuk satu server lokal.
// Kalau aplikasi dijalankan di beberapa instance (misalnya serverless di Vercel),
// tiap instance punya ID berbeda dan pengguna bisa diminta login berulang.
// Matikan dengan menghapus pemanggilan pengecekan ini bila nanti di-deploy.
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

// Memberi tanda bahwa login ini terjadi pada server yang sedang berjalan.
export async function markSessionForThisBoot() {
  const cookieStore = await cookies();
  cookieStore.set(BOOT_COOKIE, BOOT_ID, BOOT_COOKIE_OPTIONS);
}

export async function isSessionFromThisBoot() {
  const cookieStore = await cookies();
  return cookieStore.get(BOOT_COOKIE)?.value === BOOT_ID;
}
