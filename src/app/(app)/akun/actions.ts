"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { mapEnum, buildEnumMap } from "@/lib/enum-maps";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";

type UpdateAccountState = { error: string | null; success: boolean };

const ENUM_REGIONAL = buildEnumMap(
  Object.entries(REGIONAL_LABEL).map(([constant, label]) => [label, constant])
);
const ENUM_WITEL = buildEnumMap(
  Object.entries(WITEL_LABEL).map(([constant, label]) => [label, constant])
);
const VALID_ROLES = ["PRESALES", "AM", "MANAGEMENT"];
// Akun baru yang dibuat dari halaman Daftar Akun hanya boleh Presales atau AM.
// Akun Management dibuat dengan cara mengubah role akun yang sudah ada.
const CREATABLE_ROLES = ["PRESALES", "AM"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

type CreateAccountState = { error: string | null; success: boolean };

export async function createAccount(
  _prevState: CreateAccountState,
  formData: FormData
): Promise<CreateAccountState> {
  const currentUser = await getCurrentUser();
  if (!currentUser || currentUser.role !== "MANAGEMENT") {
    return { error: "Hanya Management yang dapat menambah akun.", success: false };
  }

  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;
  const phone = (formData.get("phone") as string)?.trim();
  const roleRaw = formData.get("role") as string;
  const regionalRaw = formData.get("regional") as string;
  const witelRaw = formData.get("witel") as string;

  if (!name) return { error: "Nama wajib diisi.", success: false };
  if (!email || !EMAIL_PATTERN.test(email)) {
    return { error: "Format email tidak valid.", success: false };
  }
  if (!password || password.length < MIN_PASSWORD_LENGTH) {
    return { error: `Password minimal ${MIN_PASSWORD_LENGTH} karakter.`, success: false };
  }
  if (!CREATABLE_ROLES.includes(roleRaw)) {
    return { error: "Role harus Presales atau Account Manager.", success: false };
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "Email sudah terdaftar.", success: false };
  }

  let regional: string | null = null;
  let witel: string | null = null;
  try {
    regional = regionalRaw ? mapEnum(ENUM_REGIONAL, regionalRaw, "regional") : null;
    witel = witelRaw ? mapEnum(ENUM_WITEL, witelRaw, "witel") : null;
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  const admin = createAdminClient();
  const { data: created, error: authError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: name },
  });

  if (authError || !created.user) {
    return { error: authError?.message ?? "Gagal membuat akun login.", success: false };
  }

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        phone: phone || null,
        role: roleRaw as never,
        regional: regional as never,
        witel: witel as never,
      },
    });
  } catch (err) {
    // Batalkan akun login supaya tidak ada akun Supabase tanpa pasangan di tabel User.
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/akun");
  revalidatePath("/performa");

  return { error: null, success: true };
}

export async function updateAccount(
  targetUserId: string,
  _prevState: UpdateAccountState,
  formData: FormData
): Promise<UpdateAccountState> {
  const currentUser = await getCurrentUser();
  if (!currentUser || currentUser.role !== "MANAGEMENT") {
    return { error: "Hanya Management yang dapat mengelola akun.", success: false };
  }

  const target = await prisma.user.findUnique({ where: { id: targetUserId } });
  if (!target) {
    return { error: "Akun tidak ditemukan.", success: false };
  }

  const name = (formData.get("name") as string)?.trim();
  const phone = (formData.get("phone") as string)?.trim();
  const roleRaw = formData.get("role") as string;
  const regionalRaw = formData.get("regional") as string;
  const witelRaw = formData.get("witel") as string;

  if (!name) {
    return { error: "Nama wajib diisi.", success: false };
  }
  if (!VALID_ROLES.includes(roleRaw)) {
    return { error: "Role tidak valid.", success: false };
  }

  try {
    const regional = regionalRaw ? mapEnum(ENUM_REGIONAL, regionalRaw, "regional") : null;
    const witel = witelRaw ? mapEnum(ENUM_WITEL, witelRaw, "witel") : null;

    await prisma.user.update({
      where: { id: targetUserId },
      data: {
        name,
        phone: phone || null,
        role: roleRaw as never,
        regional: regional as never,
        witel: witel as never,
      },
    });
  } catch (err) {
    return { error: (err as Error).message, success: false };
  }

  revalidatePath("/akun");
  revalidatePath("/", "layout");

  return { error: null, success: true };
}
