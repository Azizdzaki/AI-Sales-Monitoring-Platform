import { prisma } from "@/lib/prisma";
import { REGIONAL_LABEL } from "@/lib/enum-labels";
import type { Prisma } from "@prisma/client";
import { CountBarChart } from "@/components/dashboard/count-bar-chart";

export async function RegionalBreakdown({ where }: { where: Prisma.SchoolWhereInput }) {
  const grouped = await prisma.school.groupBy({
    by: ["regional"],
    where,
    _count: { _all: true },
    orderBy: { _count: { regional: "desc" } },
  });

  const data = grouped.map((g) => ({
    label: REGIONAL_LABEL[g.regional] ?? g.regional,
    value: g._count._all,
  }));

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-sm font-semibold text-foreground">Breakdown per Regional</h2>
      <p className="mb-4 text-xs text-muted-foreground">Jumlah sekolah per Regional</p>
      <CountBarChart data={data} />
    </div>
  );
}
