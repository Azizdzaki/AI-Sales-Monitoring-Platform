import type { FollowUp } from "@prisma/client";
import {
  STATUS_PRODUCT_LABEL,
  STATUS_FU_LABEL,
  KATEGORI_LABEL,
  STATUS_PORTAL_LABEL,
} from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { EditPipelineDialog } from "@/components/sekolah/edit-pipeline-dialog";

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function DetailPipelineCard({
  npsn,
  latestFollowUp,
  canEdit,
}: {
  npsn: string;
  latestFollowUp: FollowUp | null;
  canEdit: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Aktivitas Follow Up</h2>
          <p className="mb-2 text-xs text-muted-foreground">Posisi terkini di funnel penjualan</p>
        </div>
        {canEdit && (
          <EditPipelineDialog
            npsn={npsn}
            currentStatusProduct={latestFollowUp?.statusProduct}
            currentFuDate={latestFollowUp?.fuDate}
          />
        )}
      </div>

      {!latestFollowUp ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Belum ada data follow-up untuk sekolah ini.
        </p>
      ) : (
        <div className="divide-y divide-border">
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-muted-foreground">Tahap Funnel</span>
            <Badge>{STATUS_PRODUCT_LABEL[latestFollowUp.statusProduct]}</Badge>
          </div>
          <DetailRow label="Status Follow Up" value={STATUS_FU_LABEL[latestFollowUp.statusFu]} />
          <DetailRow label="Kategori" value={KATEGORI_LABEL[latestFollowUp.kategori]} />
          <DetailRow label="Status Portal" value={STATUS_PORTAL_LABEL[latestFollowUp.statusPortal]} />
          <DetailRow
            label="Follow Up Terakhir"
            value={latestFollowUp.fuDate.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          />
          <div className="pt-2">
            <span className="text-xs text-muted-foreground">Catatan Terakhir</span>
            <p className="mt-1 text-sm text-foreground">{latestFollowUp.hasilFu}</p>
          </div>
        </div>
      )}
    </div>
  );
}
