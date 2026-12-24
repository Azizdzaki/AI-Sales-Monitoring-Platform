"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { mapEnum, buildEnumMap } from "@/lib/enum-maps";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";

type UpdateProfileState = { error: string | null; success: boolean };

const ENUM_REGIONAL = buildEnumMap(
  Object.entries(REGIONAL_LABEL).map(([constant, label]) => [label, constant])
);
const ENUM_WITEL = buildEnumMap(
  Object.entries(WITEL_LABEL).map(([constant, label]) => [label, constant])
);

export async function updateProfile(
  _prevState: UpdateProfileState,
  formData: FormData
): Promise<UpdateProfileState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const name = (formData.get("name") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const isManagement = user.role === "MANAGEMENT";
  const regionalRaw = isManagement ? (formData.get("regional") as string) : "";
  const witelRaw = isManagement ? (formData.get("witel") as string) : "";

  if (!name) {
    return { error: "Nama wajib diisi.", success: false };
  }

  try {
    const data: {
      name: string;
      phone: string | null;
      regional?: string | null;
      witel?: string | null;
    } = { name, phone: phone || null };

    if (isManagement) {
      data.regional = regionalRaw ? mapEnum(ENUM_REGIONAL, regionalRaw, "regional") : null;
      data.witel = witelRaw ? mapEnum(ENUM_WITEL, witelRaw, "witel") : null;
    }

    await prisma.user.update({
      where: { id: user.id },
      data: data as never,
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/", "layout");

  return { error: null, success: true };
}

type UpdateNotificationPrefsState = { error: string | null; success: boolean };

export async function updateNotificationPrefs(
  _prevState: UpdateNotificationPrefsState,
  formData: FormData
): Promise<UpdateNotificationPrefsState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const notifyEmail = formData.get("notifyEmail") === "on";
  const notifyWeeklyRecap = formData.get("notifyWeeklyRecap") === "on";

  try {
    await prisma.user.update({
      where: { id: user.id },
      data: { notifyEmail, notifyWeeklyRecap },
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/", "layout");

  return { error: null, success: true };
}
