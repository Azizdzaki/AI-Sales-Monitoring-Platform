import { prisma } from "@/lib/prisma";
import { WITEL_LABEL } from "@/lib/enum-labels";
import type { Prisma } from "@prisma/client";
import { CountBarChart } from "@/components/dashboard/count-bar-chart";

export async function WitelBreakdown({ where }: { where: Prisma.SchoolWhereInput }) {
  const grouped = await prisma.school.groupBy({
    by: ["witel"],
    where,
    _count: { _all: true },
    orderBy: { _count: { witel: "desc" } },
  });

  const data = grouped.map((g) => ({
    label: WITEL_LABEL[g.witel] ?? g.witel,
    value: g._count._all,
  }));

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-sm font-semibold text-foreground">Breakdown per Witel</h2>
      <p className="mb-4 text-xs text-muted-foreground">
        Jumlah sekolah per Witel ({grouped.length} witel aktif) — geser untuk lihat semua
      </p>
      <CountBarChart data={data} />
    </div>
  );
}
