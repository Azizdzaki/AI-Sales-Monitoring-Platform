import type { Prisma, StatusProduct } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { STATUS_PRODUCT_LABEL } from "@/lib/enum-labels";

const STAGE_ORDER: StatusProduct[] = [
  "INISIASI",
  "SOSIALISASI",
  "PROPOSAL",
  "DEAL",
  "DELIVERY",
  "REJECT",
  "RECURRING",
  "OTHERS",
];

export async function FunnelSummary({ where }: { where: Prisma.FollowUpWhereInput }) {
  const grouped = await prisma.followUp.groupBy({
    by: ["statusProduct"],
    where,
    _count: { _all: true },
  });

  const countMap = new Map(grouped.map((g) => [g.statusProduct, g._count._all]));

  return (
    <div className="grid grid-cols-4 gap-4 rounded-lg border border-border bg-card px-4 py-4 sm:grid-cols-8">
      {STAGE_ORDER.map((stage) => (
        <div key={stage} className="flex flex-col items-center gap-1 text-center">
          <span className="text-xs text-muted-foreground">{STATUS_PRODUCT_LABEL[stage]}</span>
          <span className="text-lg font-semibold text-foreground">{countMap.get(stage) ?? 0}</span>
        </div>
      ))}
    </div>
  );
}
