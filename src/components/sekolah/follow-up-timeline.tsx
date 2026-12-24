import { ArrowRight } from "lucide-react";
import type { FollowUp } from "@prisma/client";
import { STATUS_PRODUCT_LABEL, STATUS_FU_LABEL } from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function formatDateTime(d: Date) {
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function FollowUpTimeline({ followUps }: { followUps: FollowUp[] }) {
  // followUps diasumsikan sudah terurut terbaru -> terlama (fuDate desc)
  const sorted = [...followUps].sort((a, b) => b.fuDate.getTime() - a.fuDate.getTime());

  return (
    <div>
      {sorted.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Belum ada riwayat perubahan status.
        </p>
      ) : (
        <ol className="relative flex flex-col gap-6 border-l border-border pl-6">
          {sorted.map((fu, idx) => {
            const older = sorted[idx + 1]; // entry yang lebih lama (setelah ini secara kronologis)
            const stageChanged = older && older.statusProduct !== fu.statusProduct;
            const isLatest = idx === 0;

            return (
              <li key={fu.id} className="relative">
                <span
                  className={cn(
                    "absolute -left-7.25 top-1 size-3 rounded-full border-2 border-card",
                    isLatest ? "bg-primary" : "bg-muted-foreground/40"
                  )}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {formatDateTime(fu.fuDate)}
                  </span>
                  {isLatest && (
                    <Badge variant="outline" className="text-[10px]">
                      Terbaru
                    </Badge>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2">
                  {stageChanged ? (
                    <>
                      <Badge variant="outline">{STATUS_PRODUCT_LABEL[older.statusProduct]}</Badge>
                      <ArrowRight className="size-3.5 text-muted-foreground" />
                      <Badge>{STATUS_PRODUCT_LABEL[fu.statusProduct]}</Badge>
                    </>
                  ) : (
                    <Badge variant="secondary">{STATUS_PRODUCT_LABEL[fu.statusProduct]}</Badge>
                  )}
                  <span className="text-xs text-muted-foreground">
                    · {STATUS_FU_LABEL[fu.statusFu]} · {fu.picName}
                  </span>
                </div>

                <p className="mt-1 text-sm text-foreground">{fu.hasilFu}</p>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
