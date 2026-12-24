import { prisma } from "@/lib/prisma";
import { StatusProduct, type Prisma } from "@prisma/client";
import { cn } from "@/lib/utils";

const STAGE_CONFIG: { value: StatusProduct; label: string; barColor: string; dotColor: string }[] = [
  { value: "INISIASI", label: "1. Inisiasi", barColor: "bg-zinc-400", dotColor: "bg-zinc-400" },
  { value: "SOSIALISASI", label: "2. Sosialisasi", barColor: "bg-blue-400", dotColor: "bg-blue-400" },
  { value: "PROPOSAL", label: "3. Proposal", barColor: "bg-amber-400", dotColor: "bg-amber-400" },
  { value: "DEAL", label: "4. Deal", barColor: "bg-orange-400", dotColor: "bg-orange-400" },
  { value: "DELIVERY", label: "5. Delivery", barColor: "bg-emerald-500", dotColor: "bg-emerald-500" },
  { value: "REJECT", label: "6. Reject", barColor: "bg-red-400", dotColor: "bg-red-400" },
  { value: "RECURRING", label: "7. Recurring", barColor: "bg-teal-500", dotColor: "bg-teal-500" },
  { value: "OTHERS", label: "8. Others", barColor: "bg-slate-400", dotColor: "bg-slate-400" },
];

export async function PipelineOverview({ where }: { where: Prisma.FollowUpWhereInput }) {
  const grouped = await prisma.followUp.groupBy({
    by: ["statusProduct"],
    where,
    _count: { _all: true },
  });

  const countMap = new Map(grouped.map((g) => [g.statusProduct, g._count._all]));
  const maxCount = Math.max(1, ...STAGE_CONFIG.map((s) => countMap.get(s.value) ?? 0));

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Pipeline Overview</h2>
          <p className="text-xs text-muted-foreground">Distribusi sekolah per tahap</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {STAGE_CONFIG.map((stage) => {
          const count = countMap.get(stage.value) ?? 0;
          const widthPct = (count / maxCount) * 100;
          return (
            <div key={stage.value} className="flex items-center gap-3">
              <span className="w-28 shrink-0 whitespace-nowrap text-xs text-muted-foreground">
                {stage.label}
              </span>
              <div className="h-4 flex-1 overflow-hidden rounded bg-muted">
                <div
                  className={cn("h-full rounded transition-all", stage.barColor)}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-right text-xs font-medium text-foreground">
                {count}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3">
        {STAGE_CONFIG.map((stage) => (
          <div key={stage.value} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={cn("size-2 rounded-full", stage.dotColor)} />
            {stage.label}
          </div>
        ))}
      </div>
    </div>
  );
}
