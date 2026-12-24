"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { mapEnum, ENUM_JENJANG } from "@/lib/enum-maps";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";

type AddSchoolState = { error: string | null; success: boolean };

const ENUM_REGIONAL: Record<string, string> = Object.fromEntries(
  Object.entries(REGIONAL_LABEL).map(([constant, label]) => [label, constant])
);
const ENUM_WITEL: Record<string, string> = Object.fromEntries(
  Object.entries(WITEL_LABEL).map(([constant, label]) => [label, constant])
);

export async function addSchool(
  _prevState: AddSchoolState,
  formData: FormData
): Promise<AddSchoolState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const npsn = (formData.get("npsn") as string)?.trim();
  const schoolName = (formData.get("schoolName") as string)?.trim();
  const jenjangRaw = formData.get("jenjang") as string;
  const regionalRaw = formData.get("regional") as string;
  const witelRaw = formData.get("witel") as string;

  if (!npsn || !/^\d{6,10}$/.test(npsn)) {
    return { error: "NPSN wajib diisi, 6-10 digit angka.", success: false };
  }
  if (!schoolName) {
    return { error: "Nama sekolah wajib diisi.", success: false };
  }
  if (!jenjangRaw) {
    return { error: "Jenjang wajib dipilih.", success: false };
  }
  if (!regionalRaw || !witelRaw) {
    return { error: "Regional dan Witel wajib dipilih.", success: false };
  }

  const existing = await prisma.school.findUnique({ where: { npsn } });
  if (existing) {
    return { error: `NPSN ${npsn} sudah terdaftar (${existing.schoolName}).`, success: false };
  }

  try {
    const regional = mapEnum(ENUM_REGIONAL, regionalRaw, "regional");
    const witel = mapEnum(ENUM_WITEL, witelRaw, "witel");
    const jenjang = mapEnum(ENUM_JENJANG, jenjangRaw, "jenjang");

    await prisma.$transaction(async (tx) => {
      await tx.school.create({
        data: {
          npsn,
          schoolName,
          jenjang: jenjang as never,
          regional: regional as never,
          witel: witel as never,
          assignedUserId: user.id,
        },
      });

      // Sekolah baru otomatis masuk funnel di tahap "1. Inisiasi" — supaya
      // langsung muncul di Pipeline Monitor, bukan cuma jadi master data
      // yang tidak punya posisi funnel sama sekali. Status Pipeline, Status
      // Aktivasi, Data Order, dan Kontak dilengkapi belakangan lewat halaman
      // detail sekolah (masing-masing punya tombol edit sendiri).
      const now = new Date();
      await tx.followUp.create({
        data: {
          npsn,
          picUserId: user.id,
          picName: user.name,
          fuDate: now,
          week: `Minggu ${Math.ceil(now.getDate() / 7)}`,
          regional: regional as never,
          witel: witel as never,
          customerName: "",
          customerPhone: "",
          statusFu: "RESPON" as never,
          hasilFu: "Sekolah baru ditambahkan ke sistem.",
          statusProduct: "INISIASI" as never,
          kategori: "LOP" as never,
          statusPortal: "BELUM_TERDAFTAR" as never,
        },
      });
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/sekolah");
  revalidatePath("/dashboard");
  revalidatePath("/pipeline");

  return { error: null, success: true };
}
