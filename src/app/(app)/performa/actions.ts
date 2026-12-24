"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

type UpsertTargetState = { error: string | null; success: boolean };

export async function upsertTarget(
  _prevState: UpsertTargetState,
  formData: FormData
): Promise<UpsertTargetState> {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const targetUserId = (formData.get("userId") as string)?.trim() || currentUser.id;

  if (targetUserId !== currentUser.id && currentUser.role !== "MANAGEMENT") {
    return {
      error: "Anda hanya dapat mengatur target milik sendiri.",
      success: false,
    };
  }

  const targetUser = await prisma.user.findUnique({ where: { id: targetUserId } });
  if (!targetUser) {
    return { error: "Akun tidak ditemukan.", success: false };
  }

  const month = Number(formData.get("month"));
  const year = Number(formData.get("year"));
  const targetDeal = Number(formData.get("targetDeal"));
  const targetFollowUp = Number(formData.get("targetFollowUp"));

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return { error: "Bulan tidak valid.", success: false };
  }
  if (!Number.isInteger(year) || year < 2020) {
    return { error: "Tahun tidak valid.", success: false };
  }
  if (!Number.isFinite(targetDeal) || targetDeal < 0) {
    return { error: "Target Deal wajib angka valid (≥ 0).", success: false };
  }
  if (!Number.isFinite(targetFollowUp) || targetFollowUp < 0) {
    return { error: "Target Follow Up wajib angka valid (≥ 0).", success: false };
  }

  try {
    await prisma.monthlyTarget.upsert({
      where: { userId_month_year: { userId: targetUserId, month, year } },
      update: { targetDeal, targetFollowUp },
      create: { userId: targetUserId, month, year, targetDeal, targetFollowUp },
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/performa");
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");

  return { error: null, success: true };
}
