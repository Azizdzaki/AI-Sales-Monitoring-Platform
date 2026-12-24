import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import type { User } from "@prisma/client";
import { isSessionFromThisBoot } from "@/lib/boot";

// Session Supabase Auth adalah sumber kebenaran untuk "siapa yang login".
// Role & relasi (FollowUp.pic) tetap disimpan di tabel User kita sendiri.
// getCurrentUser() men-sync keduanya: kalau user Supabase belum punya
// pasangan row di tabel User (login pertama kali), baris itu dibuat otomatis
// dengan role default PRESALES — role sesungguhnya diatur manual oleh
// Management lewat halaman admin (belum ada di Fase 1, lihat claude.md).
export async function getCurrentUser(): Promise<User | null> {
  // Sesi dari server yang sudah mati dianggap tidak login (lihat src/lib/boot.ts).
  if (!(await isSessionFromThisBoot())) return null;

  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser || !authUser.email) return null;

  const existing = await prisma.user.findUnique({ where: { email: authUser.email } });
  if (existing) return existing;

  return prisma.user.create({
    data: {
      email: authUser.email,
      name: authUser.user_metadata?.full_name ?? authUser.email,
      role: "PRESALES",
    },
  });
}

// AM/Presales hanya boleh mengedit sekolah yang di-assign ke mereka
// (School.assignedUserId). Management bisa mengedit semua sekolah tanpa
// batasan. Ini murni gating tombol edit — melihat data tetap tidak dibatasi
// untuk role manapun (lihat CLAUDE.md/decision.md soal revert RBAC berbasis
// Witel sebelumnya).
export function canEditSchool(user: Pick<User, "id" | "role">, assignedUserId: string | null) {
  if (user.role === "MANAGEMENT") return true;
  return assignedUserId === user.id;
}
