import type { FollowUp, Order, Activation } from "@prisma/client";
import {
  STATUS_PRODUCT_LABEL,
  STATUS_FU_LABEL,
  CHANNEL_LABEL,
  CRM_ORDER_TYPE_LABEL,
  STATUS_ORDER_LABEL,
  JENIS_PAKET_LABEL,
  STATUS_AKTIVASI_LABEL,
  TIPE_AKTIVASI_LABEL,
  STATUS_PEMBAYARAN_LABEL,
} from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FollowUpTimeline } from "@/components/sekolah/follow-up-timeline";
import { OrderTimeline } from "@/components/sekolah/order-timeline";
import { ActivationTimeline } from "@/components/sekolah/activation-timeline";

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

function formatDate(d: Date) {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function HistoryTabs({
  followUps,
  orders,
  activations,
}: {
  followUps: FollowUp[];
  orders: Order[];
  activations: Activation[];
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <Tabs defaultValue="follow-up">
        <TabsList>
          <TabsTrigger value="follow-up">Riwayat Follow Up ({followUps.length})</TabsTrigger>
          <TabsTrigger value="order">Riwayat Order ({orders.length})</TabsTrigger>
          <TabsTrigger value="activation">Riwayat Status Aktivasi ({activations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="follow-up">
          {followUps.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Belum ada riwayat follow-up untuk sekolah ini.
            </p>
          ) : (
            <Tabs defaultValue="timeline">
              <TabsList className="mb-3">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="table">Tabel</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline">
                <FollowUpTimeline followUps={followUps} />
              </TabsContent>

              <TabsContent value="table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>PIC</TableHead>
                      <TableHead>Status FU</TableHead>
                      <TableHead>Tahap</TableHead>
                      <TableHead>Hasil</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {followUps.map((fu) => (
                      <TableRow key={fu.id}>
                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          {formatDate(fu.fuDate)}
                        </TableCell>
                        <TableCell className="text-sm">{fu.picName}</TableCell>
                        <TableCell className="text-sm">{STATUS_FU_LABEL[fu.statusFu]}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{STATUS_PRODUCT_LABEL[fu.statusProduct]}</Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                          {fu.hasilFu}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          )}
        </TabsContent>

        <TabsContent value="order">
          {orders.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Belum ada riwayat order untuk sekolah ini.
            </p>
          ) : (
            <Tabs defaultValue="timeline">
              <TabsList className="mb-3">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="table">Tabel</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline">
                <OrderTimeline orders={orders} />
              </TabsContent>

              <TabsContent value="table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>No Order</TableHead>
                      <TableHead>Channel</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Paket</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          {formatDate(order.orderDate)}
                        </TableCell>
                        <TableCell className="text-sm">{order.noOrder}</TableCell>
                        <TableCell className="text-sm">{CHANNEL_LABEL[order.channel]}</TableCell>
                        <TableCell className="text-sm">
                          {CRM_ORDER_TYPE_LABEL[order.crmOrderType]}
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                          {JENIS_PAKET_LABEL[order.jenisPaket]}
                        </TableCell>
                        <TableCell>
                          <Badge variant={STATUS_ORDER_VARIANT[order.statusOrder]}>
                            {STATUS_ORDER_LABEL[order.statusOrder]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          )}
        </TabsContent>

        <TabsContent value="activation">
          {activations.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">
              Belum ada riwayat status aktivasi untuk sekolah ini.
            </p>
          ) : (
            <Tabs defaultValue="timeline">
              <TabsList className="mb-3">
                <TabsTrigger value="timeline">Timeline</TabsTrigger>
                <TabsTrigger value="table">Tabel</TabsTrigger>
              </TabsList>

              <TabsContent value="timeline">
                <ActivationTimeline activations={activations} />
              </TabsContent>

              <TabsContent value="table">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Tipe Aktivasi</TableHead>
                      <TableHead>Periode</TableHead>
                      <TableHead>Status Pembayaran</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {activations.map((activation) => (
                      <TableRow key={activation.id}>
                        <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                          {formatDate(activation.tanggalPengajuan)}
                        </TableCell>
                        <TableCell className="text-sm">
                          {TIPE_AKTIVASI_LABEL[activation.tipeAktivasi]}
                        </TableCell>
                        <TableCell className="text-sm">{activation.periode}</TableCell>
                        <TableCell className="text-sm">
                          {STATUS_PEMBAYARAN_LABEL[activation.statusPembayaran]}
                        </TableCell>
                        <TableCell>
                          <Badge variant={STATUS_AKTIVASI_VARIANT[activation.statusAktivasi]}>
                            {STATUS_AKTIVASI_LABEL[activation.statusAktivasi]}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TabsContent>
            </Tabs>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
