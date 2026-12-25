import { createClient } from "@supabase/supabase-js";
import { cleanEnv } from "@/lib/env";

// Klien admin memakai SUPABASE_SERVICE_ROLE_KEY yang melewati semua aturan akses.
// Hanya boleh dipanggil dari kode server (Server Action / Route Handler) setelah
// role pemanggil dicek. Jangan pernah mengimpor file ini dari komponen client.
export function createAdminClient() {
  const url = cleanEnv(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const serviceRoleKey = cleanEnv(process.env.SUPABASE_SERVICE_ROLE_KEY);

  if (!url || !serviceRoleKey) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diatur di .env.");
  }

  return createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
