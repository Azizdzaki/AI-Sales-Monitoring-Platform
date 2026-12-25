// Membersihkan nilai environment variable dari spasi/baris baru dan tanda kutip
// pembungkus (mis. "https://..." yang tertempel lengkap dengan kutipnya di dashboard
// hosting). Tanpa ini, Supabase menolak URL dengan galat "Invalid supabaseUrl".
export function cleanEnv(value: string | undefined): string {
  if (!value) return "";
  let v = value.trim();
  while (
    v.length >= 2 &&
    ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
  ) {
    v = v.slice(1, -1).trim();
  }
  return v;
}
