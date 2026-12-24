"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, canEditSchool } from "@/lib/auth";
import {
  mapEnum,
  ENUM_STATUS_PRODUCT,
  ENUM_STATUS_AKTIVASI,
} from "@/lib/enum-maps";

type AddActivityState = { error: string | null; success: boolean };

export async function addActivity(
  _prevState: AddActivityState,
  formData: FormData
): Promise<AddActivityState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const npsn = (formData.get("npsn") as string)?.trim();
  if (!npsn) {
    return { error: "Pilih sekolah terlebih dahulu.", success: false };
  }

  const school = await prisma.school.findUnique({
    where: { npsn },
    include: {
      followUps: { orderBy: { fuDate: "desc" }, take: 1 },
      activations: { orderBy: { tanggalPengajuan: "desc" }, take: 1 },
    },
  });
  if (!school) {
    return { error: "Sekolah tidak ditemukan.", success: false };
  }
  if (!canEditSchool(user, school.assignedUserId)) {
    return { error: "Anda tidak berhak mengedit sekolah ini.", success: false };
  }

  const previous = school.followUps[0];
  const hasilFu = (formData.get("hasilFu") as string)?.trim();
  const fuDateRaw = formData.get("fuDate") as string;
  const statusAktivasiRaw = formData.get("statusAktivasi") as string;
  if (!hasilFu) {
    return { error: "Hasil follow up wajib diisi.", success: false };
  }
  if (!fuDateRaw) {
    return { error: "Tanggal follow up wajib diisi.", success: false };
  }

  const existingActivation = school.activations[0];
  if (statusAktivasiRaw && !existingActivation) {
    return {
      error:
        "Sekolah ini belum punya data aktivasi — lengkapi Status Aktivasi lewat halaman detail sekolah terlebih dahulu.",
      success: false,
    };
  }

  try {
    const statusProduct = mapEnum(
      ENUM_STATUS_PRODUCT,
      formData.get("statusProduct") as string,
      "Tahap Funnel"
    );
    const fuDate = new Date(fuDateRaw);

    await prisma.$transaction(async (tx) => {
      await tx.followUp.create({
        data: {
          npsn: school.npsn,
          picUserId: user.id,
          picName: user.name,
          fuDate,
          week: `Minggu ${Math.ceil(fuDate.getDate() / 7)}`,
          regional: school.regional,
          witel: school.witel,
          customerName: previous?.customerName ?? school.schoolName,
          customerPhone: previous?.customerPhone ?? "",
          statusFu: previous?.statusFu ?? ("RESPON" as never),
          hasilFu,
          statusProduct: statusProduct as never,
          kategori: previous?.kategori ?? ("LOP" as never),
          statusPortal: previous?.statusPortal ?? ("BELUM_TERDAFTAR" as never),
        },
      });

      if (statusAktivasiRaw && existingActivation) {
        const statusAktivasi = mapEnum(ENUM_STATUS_AKTIVASI, statusAktivasiRaw, "Status Aktivasi");
        await tx.activation.create({
          data: {
            idAktivasi: `MANUAL-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            npsn: school.npsn,
            tipeAktivasi: existingActivation.tipeAktivasi,
            tanggalPengajuan: new Date(),
            tanggalBerakhir: existingActivation.tanggalBerakhir,
            periode: existingActivation.periode,
            jumlahSiswa: existingActivation.jumlahSiswa,
            jumlahOrangTua: existingActivation.jumlahOrangTua,
            jumlahGuru: existingActivation.jumlahGuru,
            regional: school.regional,
            witel: school.witel,
            statusPembayaran: existingActivation.statusPembayaran,
            statusAktivasi: statusAktivasi as never,
            statusWfm: existingActivation.statusWfm,
            statusBimtek: existingActivation.statusBimtek,
            nomorOrderWfm: null,
            tanggalOrderWfm: null,
          },
        });
      }
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/dashboard");
  revalidatePath("/pipeline");
  revalidatePath(`/sekolah/${npsn}`);
  revalidatePath("/sekolah");

  return { error: null, success: true };
}
