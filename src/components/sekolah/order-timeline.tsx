import type { Order } from "@prisma/client";
import {
  CHANNEL_LABEL,
  CRM_ORDER_TYPE_LABEL,
  STATUS_ORDER_LABEL,
  JENIS_PAKET_LABEL,
} from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const STATUS_ORDER_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  COMPLETE: "default",
  STARTWORK: "secondary",
  CANCEL: "destructive",
  DOES_NOT_EXIST: "outline",
};

const DOT_COLOR: Record<string, string> = {
  COMPLETE: "bg-primary",
  STARTWORK: "bg-muted-foreground/40",
  CANCEL: "bg-destructive",
  DOES_NOT_EXIST: "bg-muted-foreground/40",
};

function formatDateTime(d: Date) {
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function OrderTimeline({ orders }: { orders: Order[] }) {
  const sorted = [...orders].sort((a, b) => b.orderDate.getTime() - a.orderDate.getTime());

  return (
    <div>
      {sorted.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Belum ada riwayat order untuk sekolah ini.
        </p>
      ) : (
        <ol className="relative flex flex-col gap-6 border-l border-border pl-6">
          {sorted.map((order, idx) => {
            const isLatest = idx === 0;

            return (
              <li key={order.id} className="relative">
                <span
                  className={cn(
                    "absolute -left-7.25 top-1 size-3 rounded-full border-2 border-card",
                    DOT_COLOR[order.statusOrder] ?? "bg-muted-foreground/40"
                  )}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    {formatDateTime(order.orderDate)}
                  </span>
                  {isLatest && (
                    <Badge variant="outline" className="text-[10px]">
                      Terbaru
                    </Badge>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge variant={STATUS_ORDER_VARIANT[order.statusOrder]}>
                    {STATUS_ORDER_LABEL[order.statusOrder]}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    · {order.noOrder} · {CHANNEL_LABEL[order.channel]} ·{" "}
                    {CRM_ORDER_TYPE_LABEL[order.crmOrderType]}
                  </span>
                </div>

                <p className="mt-1 text-sm text-foreground">{JENIS_PAKET_LABEL[order.jenisPaket]}</p>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
