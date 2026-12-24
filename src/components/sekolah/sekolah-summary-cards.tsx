import { School, CircleCheck, TriangleAlert, CalendarClock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { classifyChurnRisk } from "@/lib/churn";

function SummaryCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{label}</p>
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <p className="mt-2 text-2xl font-semibold text-foreground">{value}</p>
    </div>
  );
}

export async function SekolahSummaryCards({ where }: { where: Prisma.SchoolWhereInput }) {
  const [total, aktif, activations, aktifSchools] = await Promise.all([
    prisma.school.count({ where }),
    prisma.school.count({
      where: { ...where, activations: { some: { statusAktivasi: "SUDAH_AKTIF" } } },
    }),
    prisma.activation.findMany({
      where: { tanggalBerakhir: { not: null }, statusAktivasi: { not: "KEDALUWARSA" } },
      select: { tanggalBerakhir: true },
    }),
    prisma.activation.findMany({
      where: { statusAktivasi: "SUDAH_AKTIF" },
      select: { tanggalPengajuan: true },
    }),
  ]);

  const berisikoChurn = activations.filter(
    (a) => a.tanggalBerakhir && classifyChurnRisk(a.tanggalBerakhir) !== null
  ).length;

  const avgDaysActive =
    aktifSchools.length > 0
      ? Math.round(
          aktifSchools.reduce(
            (sum, a) => sum + Math.max(0, Math.floor((Date.now() - a.tanggalPengajuan.getTime()) / (1000 * 60 * 60 * 24))),
            0
          ) / aktifSchools.length
        )
      : 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard label="Total Sekolah" value={String(total)} icon={School} />
      <SummaryCard label="Sekolah Aktif" value={String(aktif)} icon={CircleCheck} />
      <SummaryCard label="Berisiko Churn" value={String(berisikoChurn)} icon={TriangleAlert} />
      <SummaryCard
        label="Rata-rata Hari Aktif"
        value={aktifSchools.length > 0 ? `${avgDaysActive} hari` : "—"}
        icon={CalendarClock}
      />
    </div>
  );
}
