import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { STATUS_PRODUCT_LABEL, STATUS_ORDER_LABEL, STATUS_AKTIVASI_LABEL } from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_PRODUCT_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  DEAL: "default",
  DELIVERY: "default",
  RECURRING: "default",
  REJECT: "destructive",
};

const STATUS_ORDER_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  COMPLETE: "default",
  STARTWORK: "secondary",
  CANCEL: "destructive",
  DOES_NOT_EXIST: "outline",
};

const STATUS_AKTIVASI_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  SUDAH_AKTIF: "default",
  PROSES_AKTIVASI: "secondary",
  TUNGGU_ORDER: "secondary",
  BELUM_DIPROSES: "outline",
  KEDALUWARSA: "destructive",
};

const ROW_LIMIT = 7;

type ActivityRow = {
  id: string;
  date: Date;
  schoolName: string;
  pic: string;
  activityLabel: string;
  statusLabel: string;
  statusVariant: "default" | "secondary" | "destructive" | "outline";
  statusAktivasiLabel: string | null;
  statusAktivasiVariant: "default" | "secondary" | "destructive" | "outline";
};

function formatDate(d: Date) {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
}

export async function RecentActivity({
  followUpWhere,
  orderWhere,
}: {
  followUpWhere: Prisma.FollowUpWhereInput;
  orderWhere: Prisma.OrderWhereInput;
}) {
  const [followUps, orders] = await Promise.all([
    prisma.followUp.findMany({
      where: followUpWhere,
      orderBy: { fuDate: "desc" },
      take: ROW_LIMIT,
      include: {
        school: { include: { activations: { orderBy: { tanggalPengajuan: "desc" }, take: 1 } } },
      },
    }),
    prisma.order.findMany({
      where: orderWhere,
      orderBy: { orderDate: "desc" },
      take: ROW_LIMIT,
      include: {
        school: { include: { activations: { orderBy: { tanggalPengajuan: "desc" }, take: 1 } } },
      },
    }),
  ]);

  const rows: ActivityRow[] = [
    ...followUps.map((fu) => {
      const latestActivation = fu.school.activations[0];
      return {
        id: `fu-${fu.id}`,
        date: fu.fuDate,
        schoolName: fu.school.schoolName,
        pic: fu.picName,
        activityLabel: "Follow Up",
        statusLabel: STATUS_PRODUCT_LABEL[fu.statusProduct],
        statusVariant: STATUS_PRODUCT_VARIANT[fu.statusProduct] ?? "outline",
        statusAktivasiLabel: latestActivation
          ? STATUS_AKTIVASI_LABEL[latestActivation.statusAktivasi]
          : null,
        statusAktivasiVariant: latestActivation
          ? (STATUS_AKTIVASI_VARIANT[latestActivation.statusAktivasi] ?? "outline")
          : "outline",
      };
    }),
    ...orders.map((order) => {
      const latestActivation = order.school.activations[0];
      return {
        id: `order-${order.id}`,
        date: order.orderDate,
        schoolName: order.school.schoolName,
        pic: order.agentClosed,
        activityLabel: "Order",
        statusLabel: STATUS_ORDER_LABEL[order.statusOrder],
        statusVariant: STATUS_ORDER_VARIANT[order.statusOrder] ?? "outline",
        statusAktivasiLabel: latestActivation
          ? STATUS_AKTIVASI_LABEL[latestActivation.statusAktivasi]
          : null,
        statusAktivasiVariant: latestActivation
          ? (STATUS_AKTIVASI_VARIANT[latestActivation.statusAktivasi] ?? "outline")
          : "outline",
      };
    }),
  ]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, ROW_LIMIT);

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-sm font-semibold text-foreground">Aktivitas Terbaru</h2>
      <p className="mb-4 text-xs text-muted-foreground">
        Gabungan follow-up & order terbaru
      </p>

      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted-foreground">
          Belum ada aktivitas tercatat.
        </p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tanggal</TableHead>
              <TableHead>Sekolah</TableHead>
              <TableHead>AM</TableHead>
              <TableHead>Tahap Pipeline</TableHead>
              <TableHead>Status Aktivasi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                  {formatDate(row.date)}
                </TableCell>
                <TableCell className="max-w-32 truncate text-sm font-medium" title={row.schoolName}>
                  {row.schoolName}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{row.pic}</TableCell>
                <TableCell>
                  <Badge variant={row.statusVariant} className="whitespace-nowrap">
                    {row.statusLabel}
                  </Badge>
                </TableCell>
                <TableCell>
                  {row.statusAktivasiLabel ? (
                    <Badge variant={row.statusAktivasiVariant} className="whitespace-nowrap">
                      {row.statusAktivasiLabel}
                    </Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
