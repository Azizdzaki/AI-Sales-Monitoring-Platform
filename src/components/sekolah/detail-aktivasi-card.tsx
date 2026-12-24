import type { Activation } from "@prisma/client";
import {
  TIPE_AKTIVASI_LABEL,
  STATUS_AKTIVASI_LABEL,
  STATUS_PEMBAYARAN_LABEL,
  STATUS_WFM_LABEL,
  STATUS_BIMTEK_LABEL,
} from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { EditActivationDialog } from "@/components/sekolah/edit-activation-dialog";

const STATUS_BADGE_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  SUDAH_AKTIF: "default",
  PROSES_AKTIVASI: "secondary",
  TUNGGU_ORDER: "secondary",
  BELUM_DIPROSES: "outline",
  KEDALUWARSA: "destructive",
};

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function DetailAktivasiCard({
  npsn,
  latestActivation,
  canEdit,
}: {
  npsn: string;
  latestActivation: Activation | null;
  canEdit: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Status Aktivasi</h2>
          <p className="mb-2 text-xs text-muted-foreground">Kondisi teknis portal & langganan</p>
        </div>
        {canEdit && (
          <EditActivationDialog
            npsn={npsn}
            currentTipeAktivasi={latestActivation?.tipeAktivasi}
            currentPeriode={latestActivation?.periode}
            currentStatusPembayaran={latestActivation?.statusPembayaran}
            currentStatusAktivasi={latestActivation?.statusAktivasi}
            currentStatusWfm={latestActivation?.statusWfm}
            currentStatusBimtek={latestActivation?.statusBimtek}
            currentTanggalBerakhir={latestActivation?.tanggalBerakhir}
          />
        )}
      </div>

      {!latestActivation ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Belum ada data aktivasi untuk sekolah ini.
        </p>
      ) : (
        <div className="divide-y divide-border">
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-muted-foreground">Status</span>
            <Badge variant={STATUS_BADGE_VARIANT[latestActivation.statusAktivasi]}>
              {STATUS_AKTIVASI_LABEL[latestActivation.statusAktivasi]}
            </Badge>
          </div>
          <DetailRow label="Tipe Aktivasi" value={TIPE_AKTIVASI_LABEL[latestActivation.tipeAktivasi]} />
          <DetailRow label="Periode" value={latestActivation.periode} />
          <DetailRow
            label="Status Pembayaran"
            value={STATUS_PEMBAYARAN_LABEL[latestActivation.statusPembayaran]}
          />
          <DetailRow label="Status WFM" value={STATUS_WFM_LABEL[latestActivation.statusWfm]} />
          <DetailRow label="Status BIMTEK" value={STATUS_BIMTEK_LABEL[latestActivation.statusBimtek]} />
          <DetailRow
            label="Tanggal Berakhir"
            value={
              latestActivation.tanggalBerakhir
                ? latestActivation.tanggalBerakhir.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : "—"
            }
          />
        </div>
      )}
    </div>
  );
}
