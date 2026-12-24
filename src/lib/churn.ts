export type ChurnRisk = "TINGGI" | "SEDANG" | "RENDAH";

// Threshold murni berbasis tanggal — TIDAK melibatkan AI. "Hari lagi" dihitung
// dari tanggalBerakhir Activation ke hari ini. Tinggi = sudah lewat atau ≤7
// hari lagi, Sedang = 8-30 hari, Rendah = 31-60 hari. Di luar 60 hari atau
// tanpa tanggalBerakhir dianggap tidak berisiko (bukan kandidat churn).
const TINGGI_MAX_DAYS = 7;
const SEDANG_MAX_DAYS = 30;
const RENDAH_MAX_DAYS = 60;

export function daysUntil(date: Date): number {
  const diff = date.getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function classifyChurnRisk(tanggalBerakhir: Date): ChurnRisk | null {
  const daysLeft = daysUntil(tanggalBerakhir);
  if (daysLeft <= TINGGI_MAX_DAYS) return "TINGGI";
  if (daysLeft <= SEDANG_MAX_DAYS) return "SEDANG";
  if (daysLeft <= RENDAH_MAX_DAYS) return "RENDAH";
  return null;
}

export function churnReasonTemplate(risk: ChurnRisk, daysLeft: number): string {
  if (daysLeft < 0) {
    return `Masa langganan sudah berakhir ${Math.abs(daysLeft)} hari lalu`;
  }
  if (risk === "TINGGI") {
    return `Masa langganan berakhir dalam ${daysLeft} hari`;
  }
  if (risk === "SEDANG") {
    return `Masa langganan berakhir dalam ${daysLeft} hari, perlu ditindaklanjuti`;
  }
  return `Masa langganan berakhir dalam ${daysLeft} hari, pantau secara berkala`;
}

export const CHURN_RISK_LABEL: Record<ChurnRisk, string> = {
  TINGGI: "Tinggi",
  SEDANG: "Sedang",
  RENDAH: "Rendah",
};

export function whatsappLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

