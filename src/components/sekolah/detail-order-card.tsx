import type { Order } from "@prisma/client";
import {
  CHANNEL_LABEL,
  JENIS_PAKET_LABEL,
  CRM_ORDER_TYPE_LABEL,
  STATUS_ORDER_LABEL,
} from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { AddOrderDialog } from "@/components/sekolah/add-order-dialog";

const STATUS_ORDER_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  COMPLETE: "default",
  STARTWORK: "secondary",
  CANCEL: "destructive",
  DOES_NOT_EXIST: "outline",
};

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}

export function DetailOrderCard({
  npsn,
  latestOrder,
  jenjang,
  canEdit,
}: {
  npsn: string;
  latestOrder: Order | null;
  jenjang?: string;
  canEdit: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Data Order</h2>
          <p className="mb-2 text-xs text-muted-foreground">Channel, paket, dan tipe order</p>
        </div>
        {canEdit && (
          <AddOrderDialog
            npsn={npsn}
            currentJenjang={jenjang}
            currentStatusOrder={latestOrder?.statusOrder}
            currentNoOrder={latestOrder?.noOrder}
            currentOrderDate={latestOrder?.orderDate}
          />
        )}
      </div>

      {!latestOrder ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Belum ada order untuk sekolah ini.
        </p>
      ) : (
        <div className="divide-y divide-border">
          <div className="flex items-center justify-between py-2">
            <span className="text-xs text-muted-foreground">Status</span>
            <Badge variant={STATUS_ORDER_VARIANT[latestOrder.statusOrder]}>
              {STATUS_ORDER_LABEL[latestOrder.statusOrder]}
            </Badge>
          </div>
          <DetailRow label="Channel" value={CHANNEL_LABEL[latestOrder.channel]} />
          <DetailRow label="Jenis Paket" value={JENIS_PAKET_LABEL[latestOrder.jenisPaket]} />
          <DetailRow label="Tipe Order" value={CRM_ORDER_TYPE_LABEL[latestOrder.crmOrderType]} />
          <DetailRow label="No Order" value={latestOrder.noOrder} />
          <DetailRow
            label="Tanggal Order"
            value={latestOrder.orderDate.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          />
        </div>
      )}
    </div>
  );
}
