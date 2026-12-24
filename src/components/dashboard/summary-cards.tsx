import { School, Target, TriangleAlert, TrendingUp } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { cn } from "@/lib/utils";
import type { Prisma } from "@prisma/client";
import { classifyChurnRisk } from "@/lib/churn";

function SummaryCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string;
  value: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{label}</p>
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}

export async function SummaryCards({ where }: { where: Prisma.SchoolWhereInput }) {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const [totalSekolah, targets, activations, dealCount] = await Promise.all([
    prisma.school.count({ where }),
    prisma.monthlyTarget.findMany({ where: { month, year } }),
    prisma.activation.findMany({
      where: { tanggalBerakhir: { not: null }, statusAktivasi: { not: "KEDALUWARSA" } },
      select: { tanggalBerakhir: true },
    }),
    prisma.school.count({
      where: { ...where, followUps: { some: { statusProduct: { in: ["DEAL", "RECURRING"] } } } },
    }),
  ]);

  const targetDealTotal = targets.reduce((sum, t) => sum + t.targetDeal, 0);
  const monthStart = new Date(year, month - 1, 1);
  const monthEnd = new Date(year, month, 1);
  const dealTercapai = await prisma.followUp.count({
    where: {
      statusProduct: { in: ["DEAL", "RECURRING"] },
      fuDate: { gte: monthStart, lt: monthEnd },
    },
  });

  const berisikoChurn = activations.filter(
    (a) => a.tanggalBerakhir && classifyChurnRisk(a.tanggalBerakhir) !== null
  ).length;

  const konversi = totalSekolah > 0 ? Math.round((dealCount / totalSekolah) * 100) : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard
        label="Total Sekolah"
        value={String(totalSekolah)}
        hint="Terdaftar di sistem"
        icon={School}
      />
      <SummaryCard
        label="Target Bulanan"
        value={targetDealTotal > 0 ? `${dealTercapai}/${targetDealTotal}` : "—"}
        hint={targetDealTotal > 0 ? "Deal tercapai bulan ini" : "Belum ada target diatur"}
        icon={Target}
      />
      <SummaryCard
        label="Berisiko Churn"
        value={String(berisikoChurn)}
        hint="Langganan segera berakhir"
        icon={TriangleAlert}
      />
      <SummaryCard
        label="Tingkat Konversi"
        value={`${konversi}%`}
        hint="Sekolah mencapai tahap Deal"
        icon={TrendingUp}
      />
    </div>
  );
}
