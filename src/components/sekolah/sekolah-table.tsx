import Link from "next/link";
import type { Prisma, Regional, Witel, StatusAktivasi } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  REGIONAL_LABEL,
  WITEL_LABEL,
  STATUS_AKTIVASI_LABEL,
  STATUS_PRODUCT_LABEL,
  JENIS_PAKET_LABEL,
} from "@/lib/enum-labels";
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

const PAGE_SIZE = 10;

const STATUS_BADGE_VARIANT: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  SUDAH_AKTIF: "default",
  PROSES_AKTIVASI: "secondary",
  TUNGGU_ORDER: "secondary",
  BELUM_DIPROSES: "outline",
  KEDALUWARSA: "destructive",
};

function formatDate(d: Date) {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export async function SekolahTable({
  search,
  status,
  regional,
  witel,
  pic,
  page,
  scopeWhere,
}: {
  search?: string;
  status?: StatusAktivasi;
  regional?: Regional;
  witel?: Witel;
  pic?: string;
  page: number;
  scopeWhere?: Prisma.SchoolWhereInput;
}) {
  const where: Prisma.SchoolWhereInput = {
    ...scopeWhere,
    ...(regional && { regional }),
    ...(witel && { witel }),
    ...(status && { activations: { some: { statusAktivasi: status } } }),
    ...(pic && { followUps: { some: { picName: pic } } }),
    ...(search && {
      OR: [
        { schoolName: { contains: search, mode: "insensitive" } },
        { npsn: { contains: search } },
      ],
    }),
  };

  const [schoolsUnsorted, total] = await Promise.all([
    prisma.school.findMany({
      where,
      include: {
        followUps: { orderBy: { fuDate: "desc" }, take: 1 },
        activations: { orderBy: { tanggalPengajuan: "desc" }, take: 1 },
        orders: { orderBy: { orderDate: "desc" }, take: 1 },
      },
    }),
    prisma.school.count({ where }),
  ]);

  const schoolsSorted = schoolsUnsorted.sort((a, b) => {
    const aDate = a.followUps[0]?.fuDate.getTime() ?? 0;
    const bDate = b.followUps[0]?.fuDate.getTime() ?? 0;
    return bDate - aDate;
  });
  const schools = schoolsSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  function pageHref(p: number) {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (status) params.set("status", status);
    if (regional) params.set("regional", regional);
    if (witel) params.set("witel", witel);
    if (pic) params.set("pic", pic);
    params.set("page", String(p));
    return `/sekolah?${params.toString()}`;
  }

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Sekolah</TableHead>
            <TableHead>NPSN</TableHead>
            <TableHead>AM/Presales</TableHead>
            <TableHead>Paket</TableHead>
            <TableHead>Tahap Pipeline</TableHead>
            <TableHead>Status Aktivitas</TableHead>
            <TableHead>Terakhir Follow Up</TableHead>
            <TableHead className="text-center">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {schools.length === 0 && (
            <TableRow>
              <TableCell colSpan={8} className="py-10 text-center text-sm text-muted-foreground">
                Tidak ada sekolah yang cocok dengan filter ini.
              </TableCell>
            </TableRow>
          )}
          {schools.map((school) => {
            const latestFollowUp = school.followUps[0];
            const latestActivation = school.activations[0];
            const latestOrder = school.orders[0];
            return (
              <TableRow key={school.npsn}>
                <TableCell>
                  <div className="font-medium text-foreground">{school.schoolName}</div>
                  <div className="text-xs text-muted-foreground">
                    {REGIONAL_LABEL[school.regional]} · {WITEL_LABEL[school.witel]}
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{school.npsn}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {latestFollowUp?.picName ?? "—"}
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {latestOrder ? JENIS_PAKET_LABEL[latestOrder.jenisPaket] : "—"}
                </TableCell>
                <TableCell>
                  {latestFollowUp ? (
                    <Badge variant="outline">{STATUS_PRODUCT_LABEL[latestFollowUp.statusProduct]}</Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell>
                  {latestActivation ? (
                    <Badge variant={STATUS_BADGE_VARIANT[latestActivation.statusAktivasi]}>
                      {STATUS_AKTIVASI_LABEL[latestActivation.statusAktivasi]}
                    </Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">Belum ada aktivasi</span>
                  )}
                </TableCell>
                <TableCell className="whitespace-nowrap text-sm text-muted-foreground">
                  {latestFollowUp ? formatDate(latestFollowUp.fuDate) : "—"}
                </TableCell>
                <TableCell className="text-center">
                  <Link
                    href={`/sekolah/${school.npsn}`}
                    className={buttonVariants({ variant: "outline", size: "sm" })}
                  >
                    Detail
                  </Link>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Menampilkan {schools.length} dari {total} sekolah
        </p>
        {totalPages > 1 && (
          <Pagination className="mx-0 w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  href={page > 1 ? pageHref(page - 1) : undefined}
                  aria-disabled={page <= 1}
                  className={page <= 1 ? "pointer-events-none opacity-50" : undefined}
                />
              </PaginationItem>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .map((p, idx, arr) => (
                  <PaginationItem key={p}>
                    {idx > 0 && arr[idx - 1] !== p - 1 ? (
                      <span className="px-2 text-muted-foreground">…</span>
                    ) : null}
                    <PaginationLink href={pageHref(p)} isActive={p === page}>
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ))}
              <PaginationItem>
                <PaginationNext
                  href={page < totalPages ? pageHref(page + 1) : undefined}
                  aria-disabled={page >= totalPages}
                  className={page >= totalPages ? "pointer-events-none opacity-50" : undefined}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
      </div>
    </div>
  );
}
