import { ArrowRight } from "lucide-react";
import type { Activation } from "@prisma/client";
import { STATUS_AKTIVASI_LABEL, TIPE_AKTIVASI_LABEL } from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function formatDateTime(d: Date) {
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function ActivationTimeline({ activations }: { activations: Activation[] }) {
  const sorted = [...activations].sort(
    (a, b) => b.tanggalPengajuan.getTime() - a.tanggalPengajuan.getTime()
  );

  return (
    <div>
      {sorted.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Belum ada riwayat perubahan status aktivasi.
        </p>
      ) : (
        <ol className="relative flex flex-col gap-6 border-l border-border pl-6">
          {sorted.map((activation, idx) => {
            const older = sorted[idx + 1];
            const statusChanged = older && older.statusAktivasi !== activation.statusAktivasi;
            const isLatest = idx === 0;

            return (
              <li key={activation.id} className="relative">
                <span
                  className={cn(
                    "absolute -left-7.25 top-1 size-3 rounded-full border-2 border-card",
                    isLatest ? "bg-primary" : "bg-muted-foreground/40"
                  )}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {formatDateTime(activation.tanggalPengajuan)}
                  </span>
                  {isLatest && (
                    <Badge variant="outline" className="text-[10px]">
                      Terbaru
                    </Badge>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2">
                  {statusChanged ? (
                    <>
                      <Badge variant="outline">{STATUS_AKTIVASI_LABEL[older.statusAktivasi]}</Badge>
                      <ArrowRight className="size-3.5 text-muted-foreground" />
                      <Badge>{STATUS_AKTIVASI_LABEL[activation.statusAktivasi]}</Badge>
                    </>
                  ) : (
                    <Badge variant="secondary">{STATUS_AKTIVASI_LABEL[activation.statusAktivasi]}</Badge>
                  )}
                  <span className="text-xs text-muted-foreground">
                    · {TIPE_AKTIVASI_LABEL[activation.tipeAktivasi]} · {activation.periode}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
