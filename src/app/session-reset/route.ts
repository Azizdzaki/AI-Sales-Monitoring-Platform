import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { BOOT_COOKIE } from "@/lib/boot";

// Dipanggil saat sesi login berasal dari server yang sudah mati (server dinyalakan
// ulang). Sesi dihapus lalu pengguna diarahkan ke halaman login.
export async function GET(request: Request) {
  const { origin } = new URL(request.url);

  const supabase = await createClient();
  await supabase.auth.signOut();

  const response = NextResponse.redirect(`${origin}/login`);
  response.cookies.delete(BOOT_COOKIE);
  return response;
}
