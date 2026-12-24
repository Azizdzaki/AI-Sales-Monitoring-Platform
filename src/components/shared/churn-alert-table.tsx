import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { classifyChurnRisk, daysUntil, whatsappLink } from "@/lib/churn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const RISK_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  TINGGI: "destructive",
  SEDANG: "secondary",
  RENDAH: "outline",
};

const RISK_LABEL: Record<string, string> = {
  TINGGI: "Tinggi",
  SEDANG: "Sedang",
  RENDAH: "Rendah",
};

const PAGE_SIZE = 10;

function formatDate(d: Date) {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export async function ChurnAlertTable({
  userId,
  risk: riskFilter,
  page = 1,
}: {
  userId?: string;
  risk?: string;
  page?: number;
}) {
  const activations = await prisma.activation.findMany({
    where: {
      tanggalBerakhir: { not: null },
      statusAktivasi: { not: "KEDALUWARSA" },
    },
    include: {
      school: {
        include: {
          followUps: { orderBy: { fuDate: "desc" }, take: 1 },
        },
      },
    },
  });

  const risky = activations
    .map((a) => {
      const risk = a.tanggalBerakhir ? classifyChurnRisk(a.tanggalBerakhir) : null;
      return risk ? { activation: a, risk, daysLeft: daysUntil(a.tanggalBerakhir!) } : null;
    })
    .filter((v): v is NonNullable<typeof v> => v !== null)
    .filter((v) => !riskFilter || v.risk === riskFilter)
    .filter((v) => !userId || v.activation.school.followUps[0]?.picUserId === userId)
    .sort((a, b) => {
      const aDate = a.activation.school.followUps[0]?.fuDate.getTime() ?? 0;
      const bDate = b.activation.school.followUps[0]?.fuDate.getTime() ?? 0;
      return bDate - aDate;
    });

  const totalPages = Math.max(1, Math.ceil(risky.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visible = risky.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function pageHref(p: number) {
    const params = new URLSearchParams();
    if (userId) params.set("userId", userId);
    if (riskFilter) params.set("risk", riskFilter);
    params.set("churnPage", String(p));
    return `/performa?${params.toString()}`;
  }

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Peringatan Churn</h2>
          <p className="text-xs text-muted-foreground">Sekolah berisiko tidak berlangganan</p>
        </div>
        {risky.length > 0 && <Badge variant="destructive">{risky.length}</Badge>}
      </div>

      {risky.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
          <TriangleAlert className="size-8 text-muted-foreground/30" />
          <p className="max-w-55 text-xs text-muted-foreground">
            Tidak ada sekolah berisiko churn saat ini.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama Sekolah</TableHead>
                  <TableHead>NPSN</TableHead>
                  <TableHead>AM/Presales</TableHead>
                  <TableHead>Terakhir Aktif</TableHead>
                  <TableHead>Risiko</TableHead>
                  <TableHead className="text-center">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visible.map(({ activation, risk }) => {
                  const phone = activation.school.followUps[0]?.customerPhone;
                  const picName = activation.school.followUps[0]?.picName;
                  const message = `Halo, kami dari Pijar Sekolah ingin menginformasikan bahwa langganan ${activation.school.schoolName} akan segera berakhir. Mohon konfirmasi untuk perpanjangan.`;

                  return (
                    <TableRow key={activation.id}>
                      <TableCell className="text-sm font-medium text-foreground">
                        {activation.school.schoolName}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {activation.school.npsn}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {picName ?? "—"}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                        {activation.school.followUps[0]
                          ? formatDate(activation.school.followUps[0].fuDate)
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={RISK_VARIANT[risk]}>{RISK_LABEL[risk]}</Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {phone ? (
                          <Link
                            href={whatsappLink(phone, message)}
                            target="_blank"
                            className={buttonVariants({ variant: "outline", size: "sm" })}
                          >
                            Hubungi
                          </Link>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {totalPages > 1 && (
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <p className="text-xs text-muted-foreground">
                Menampilkan {visible.length} dari {risky.length} sekolah
              </p>
              <Pagination className="mx-0 w-auto">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href={currentPage > 1 ? pageHref(currentPage - 1) : undefined}
                      aria-disabled={currentPage <= 1}
                      className={currentPage <= 1 ? "pointer-events-none opacity-50" : undefined}
                    />
                  </PaginationItem>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                    .map((p, idx, arr) => (
                      <PaginationItem key={p}>
                        {idx > 0 && arr[idx - 1] !== p - 1 ? (
                          <span className="px-2 text-muted-foreground">…</span>
                        ) : null}
                        <PaginationLink href={pageHref(p)} isActive={p === currentPage}>
                          {p}
                        </PaginationLink>
                      </PaginationItem>
                    ))}
                  <PaginationItem>
                    <PaginationNext
                      href={currentPage < totalPages ? pageHref(currentPage + 1) : undefined}
                      aria-disabled={currentPage >= totalPages}
                      className={
                        currentPage >= totalPages ? "pointer-events-none opacity-50" : undefined
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          )}
        </>
      )}
    </div>
  );
}
