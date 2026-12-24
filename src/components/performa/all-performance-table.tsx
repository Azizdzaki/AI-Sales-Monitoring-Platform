import { prisma } from "@/lib/prisma";
import type { StatusProduct } from "@prisma/client";
import { ROLE_LABEL } from "@/lib/enum-labels";
import { Badge } from "@/components/ui/badge";
import { MonthSelect } from "@/components/performa/month-select";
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

const PAGE_SIZE = 5;

const MONTH_LABEL = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function statusFromProgress(progress: number): { label: string; variant: "default" | "secondary" | "destructive" } {
  if (progress >= 100) return { label: "Tercapai", variant: "default" };
  if (progress >= 70) return { label: "On Track", variant: "secondary" };
  return { label: "At Risk", variant: "destructive" };
}

export async function AllPerformanceTable({
  month,
  year,
  fuDateRange,
  rangeParams,
  userId,
  page = 1,
}: {
  month: number;
  year: number;
  fuDateRange?: { gte: Date; lte?: Date };
  rangeParams?: { from?: string; to?: string };
  userId?: string;
  page?: number;
}) {
  const [allUsers, total] = await Promise.all([
    prisma.user.findMany({
      where: { role: { in: ["AM", "PRESALES"] }, ...(userId && { id: userId }) },
      orderBy: { name: "asc" },
      include: {
        monthlyTargets: { where: { month, year } },
      },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.user.count({ where: { role: { in: ["AM", "PRESALES"] }, ...(userId && { id: userId }) } }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  function pageHref(p: number) {
    const params = new URLSearchParams();
    if (userId) params.set("userId", userId);
    if (rangeParams?.from) params.set("from", rangeParams.from);
    if (rangeParams?.to) params.set("to", rangeParams.to);
    params.set("perfMonth", String(month));
    params.set("perfYear", String(year));
    params.set("perfPage", String(p));
    return `/performa?${params.toString()}`;
  }

  const monthStart = new Date(year, month - 1, 1);
  const monthEnd = new Date(year, month, 1);
  const dealWhere = fuDateRange
    ? { statusProduct: { in: ["DEAL", "RECURRING"] as StatusProduct[] }, fuDate: fuDateRange }
    : {
        statusProduct: { in: ["DEAL", "RECURRING"] as StatusProduct[] },
        fuDate: { gte: monthStart, lt: monthEnd },
      };
  const fuWhere = fuDateRange
    ? { fuDate: fuDateRange }
    : { fuDate: { gte: monthStart, lt: monthEnd } };

  const rows = await Promise.all(
    allUsers.map(async (u) => {
      const [dealCount, followUpCount] = await Promise.all([
        prisma.followUp.count({ where: { ...dealWhere, picUserId: u.id } }),
        prisma.followUp.count({ where: { ...fuWhere, picUserId: u.id } }),
      ]);
      const target = u.monthlyTargets[0];
      const targetDeal = target?.targetDeal ?? 0;
      const targetFollowUp = target?.targetFollowUp ?? 0;
      const dealProgress = targetDeal > 0 ? Math.round((dealCount / targetDeal) * 100) : 0;

      return { user: u, dealCount, followUpCount, targetDeal, targetFollowUp, dealProgress };
    })
  );

  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-start justify-between gap-2 border-b border-border p-5">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Performa per Account Manager</h2>
          <p className="text-xs text-muted-foreground">
            {fuDateRange
              ? `Pencapaian dihitung dari rentang tanggal filter. Target mengikuti bulan ${MONTH_LABEL[month - 1]} ${year}.`
              : `Progress pencapaian target individu bulan ${MONTH_LABEL[month - 1]} ${year}`}
          </p>
        </div>
        <MonthSelect
          month={month}
          year={year}
          monthParam="perfMonth"
          yearParam="perfYear"
          resetParams={["perfPage"]}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Account Manager</TableHead>
            <TableHead>Target Deal</TableHead>
            <TableHead>Tercapai</TableHead>
            <TableHead>Follow Up</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="py-10 text-center text-sm text-muted-foreground">
                Belum ada akun AM/Presales.
              </TableCell>
            </TableRow>
          )}
          {rows.map(({ user, dealCount, followUpCount, targetDeal, targetFollowUp, dealProgress }) => {
            const status = statusFromProgress(dealProgress);
            return (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                      {initials(user.name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{ROLE_LABEL[user.role]}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">{targetDeal || "—"}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{dealCount}</TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {followUpCount}
                  {targetFollowUp > 0 && ` / ${targetFollowUp}`}
                </TableCell>
                <TableCell className="w-32">
                  {targetDeal > 0 ? (
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${Math.min(100, dealProgress)}%` }}
                      />
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">Belum ada target</span>
                  )}
                </TableCell>
                <TableCell>
                  {targetDeal > 0 ? (
                    <Badge variant={status.variant}>{status.label}</Badge>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Menampilkan {rows.length} dari {total} account manager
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
    </div>
  );
}
