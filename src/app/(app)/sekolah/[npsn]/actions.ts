"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, canEditSchool } from "@/lib/auth";
import {
  mapEnum,
  ENUM_STATUS_PRODUCT,
  ENUM_TIPE_AKTIVASI,
  ENUM_STATUS_PEMBAYARAN,
  ENUM_STATUS_AKTIVASI,
  ENUM_STATUS_WFM,
  ENUM_STATUS_BIMTEK,
  ENUM_CHANNEL,
  ENUM_CRM_ORDER_TYPE,
  ENUM_JENIS_PAKET,
  ENUM_JENJANG,
  ENUM_STATUS_ORDER,
} from "@/lib/enum-maps";

type UpdateFollowUpState = { error: string | null; success: boolean };

export async function updateFollowUp(
  npsn: string,
  _prevState: UpdateFollowUpState,
  formData: FormData
): Promise<UpdateFollowUpState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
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
          customerName: previous?.customerName ?? "",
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

  revalidatePath(`/sekolah/${npsn}`);
  revalidatePath("/pipeline");
  revalidatePath("/dashboard");
  revalidatePath("/sekolah");

  return { error: null, success: true };
}

type UpdateKontakState = { error: string | null; success: boolean };

export async function updateKontak(
  npsn: string,
  _prevState: UpdateKontakState,
  formData: FormData
): Promise<UpdateKontakState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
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
  const customerName = (formData.get("customerName") as string)?.trim();
  const customerPhone = (formData.get("customerPhone") as string)?.trim();
  const jumlahSiswa = Number(formData.get("jumlahSiswa"));
  const jumlahOrangTua = Number(formData.get("jumlahOrangTua"));
  const jumlahGuru = Number(formData.get("jumlahGuru"));

  if (!customerName || !customerPhone) {
    return { error: "Nama pelanggan dan telepon wajib diisi.", success: false };
  }

  if (!previous) {
    return {
      error: "Belum ada riwayat follow up — kontak hanya bisa diedit setelah ada follow up pertama.",
      success: false,
    };
  }

  if (
    !Number.isFinite(jumlahSiswa) ||
    !Number.isFinite(jumlahOrangTua) ||
    !Number.isFinite(jumlahGuru) ||
    jumlahSiswa < 0 ||
    jumlahOrangTua < 0 ||
    jumlahGuru < 0
  ) {
    return { error: "Jumlah siswa, orang tua, dan guru wajib angka valid (≥ 0).", success: false };
  }

  const existingActivation = school.activations[0];

  try {
    await prisma.$transaction(async (tx) => {
      await tx.followUp.create({
        data: {
          npsn: school.npsn,
          picUserId: user.id,
          picName: previous.picName,
          fuDate: new Date(),
          week: `Minggu ${Math.ceil(new Date().getDate() / 7)}`,
          regional: school.regional,
          witel: school.witel,
          customerName,
          customerPhone,
          statusFu: previous.statusFu,
          hasilFu: previous.hasilFu,
          statusProduct: previous.statusProduct,
          kategori: previous.kategori,
          statusPortal: previous.statusPortal,
        },
      });

      if (existingActivation) {
        await tx.activation.create({
          data: {
            idAktivasi: generateIdAktivasi(),
            npsn: school.npsn,
            tipeAktivasi: existingActivation.tipeAktivasi,
            tanggalPengajuan: new Date(),
            tanggalBerakhir: existingActivation.tanggalBerakhir,
            periode: existingActivation.periode,
            jumlahSiswa,
            jumlahOrangTua,
            jumlahGuru,
            regional: school.regional,
            witel: school.witel,
            statusPembayaran: existingActivation.statusPembayaran,
            statusAktivasi: existingActivation.statusAktivasi,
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

  revalidatePath(`/sekolah/${npsn}`);
  revalidatePath("/pipeline");
  revalidatePath("/dashboard");
  revalidatePath("/sekolah");

  return { error: null, success: true };
}

type UpdateActivationState = { error: string | null; success: boolean };

function generateIdAktivasi(): string {
  return `MANUAL-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function updateActivation(
  npsn: string,
  _prevState: UpdateActivationState,
  formData: FormData
): Promise<UpdateActivationState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const school = await prisma.school.findUnique({
    where: { npsn },
    include: { activations: { orderBy: { tanggalPengajuan: "desc" }, take: 1 } },
  });
  if (!school) {
    return { error: "Sekolah tidak ditemukan.", success: false };
  }
  if (!canEditSchool(user, school.assignedUserId)) {
    return { error: "Anda tidak berhak mengedit sekolah ini.", success: false };
  }

  const periode = (formData.get("periode") as string)?.trim();
  const tanggalBerakhirRaw = formData.get("tanggalBerakhir") as string;

  if (!periode) {
    return { error: "Periode wajib diisi.", success: false };
  }

  const existing = school.activations[0];
  const jumlahSiswa = existing?.jumlahSiswa ?? 0;
  const jumlahOrangTua = existing?.jumlahOrangTua ?? 0;
  const jumlahGuru = existing?.jumlahGuru ?? 0;

  try {
    const tipeAktivasi = mapEnum(
      ENUM_TIPE_AKTIVASI,
      formData.get("tipeAktivasi") as string,
      "Tipe Aktivasi"
    );
    const statusPembayaran = mapEnum(
      ENUM_STATUS_PEMBAYARAN,
      formData.get("statusPembayaran") as string,
      "Status Pembayaran"
    );
    const statusAktivasi = mapEnum(
      ENUM_STATUS_AKTIVASI,
      formData.get("statusAktivasi") as string,
      "Status Aktivasi"
    );
    const statusWfm = mapEnum(ENUM_STATUS_WFM, formData.get("statusWfm") as string, "Status WFM");
    const statusBimtek = mapEnum(
      ENUM_STATUS_BIMTEK,
      formData.get("statusBimtek") as string,
      "Status BIMTEK"
    );
    const tanggalBerakhir = tanggalBerakhirRaw ? new Date(tanggalBerakhirRaw) : null;

    await prisma.activation.create({
      data: {
        idAktivasi: generateIdAktivasi(),
        npsn: school.npsn,
        tipeAktivasi: tipeAktivasi as never,
        tanggalPengajuan: new Date(),
        tanggalBerakhir,
        periode,
        jumlahSiswa,
        jumlahOrangTua,
        jumlahGuru,
        regional: school.regional,
        witel: school.witel,
        statusPembayaran: statusPembayaran as never,
        statusAktivasi: statusAktivasi as never,
        statusWfm: statusWfm as never,
        statusBimtek: statusBimtek as never,
        nomorOrderWfm: null,
        tanggalOrderWfm: null,
      },
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath(`/sekolah/${npsn}`);
  revalidatePath("/pipeline");
  revalidatePath("/dashboard");
  revalidatePath("/sekolah");

  return { error: null, success: true };
}

type AddOrderState = { error: string | null; success: boolean };

export async function addOrder(
  npsn: string,
  _prevState: AddOrderState,
  formData: FormData
): Promise<AddOrderState> {
  const user = await getCurrentUser();
  if (!user) {
    return { error: "Sesi login tidak ditemukan, silakan masuk ulang.", success: false };
  }

  const school = await prisma.school.findUnique({ where: { npsn } });
  if (!school) {
    return { error: "Sekolah tidak ditemukan.", success: false };
  }
  if (!canEditSchool(user, school.assignedUserId)) {
    return { error: "Anda tidak berhak mengedit sekolah ini.", success: false };
  }

  try {
    const channel = mapEnum(ENUM_CHANNEL, formData.get("channel") as string, "Channel");
    const jenisPaket = mapEnum(
      ENUM_JENIS_PAKET,
      formData.get("jenisPaket") as string,
      "Jenis Paket"
    );
    const crmOrderType = mapEnum(
      ENUM_CRM_ORDER_TYPE,
      formData.get("crmOrderType") as string,
      "Tipe Order"
    );
    const jenjangRaw = formData.get("jenjang") as string;
    const jenjang = jenjangRaw ? mapEnum(ENUM_JENJANG, jenjangRaw, "Jenjang") : school.jenjang;

    if (!jenjang) {
      return {
        error: "Jenjang wajib diisi (sekolah belum punya jenjang tercatat).",
        success: false,
      };
    }

    const statusOrder = mapEnum(
      ENUM_STATUS_ORDER,
      formData.get("statusOrder") as string,
      "Status Order"
    );
    const noOrder = (formData.get("noOrder") as string)?.trim();
    const orderDateRaw = formData.get("orderDate") as string;

    if (!noOrder) {
      return { error: "No Order wajib diisi.", success: false };
    }
    if (!orderDateRaw) {
      return { error: "Tanggal Order wajib diisi.", success: false };
    }

    const orderDate = new Date(orderDateRaw);
    const now = new Date();

    await prisma.order.create({
      data: {
        noOrder,
        npsn: school.npsn,
        agentClosed: user.name,
        channel: channel as never,
        orderDate,
        orderTime: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
        crmOrderType: crmOrderType as never,
        segmen: "Edu",
        customerName: school.schoolName,
        jenjang: jenjang as never,
        regional: school.regional,
        witel: school.witel,
        statusOrder: statusOrder as never,
        jenisPaket: jenisPaket as never,
      },
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath(`/sekolah/${npsn}`);
  revalidatePath("/sekolah");

  return { error: null, success: true };
}
