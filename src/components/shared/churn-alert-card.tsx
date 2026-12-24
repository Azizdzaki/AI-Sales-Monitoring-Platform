import Link from "next/link";
import { TriangleAlert } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { classifyChurnRisk, churnReasonTemplate, daysUntil, whatsappLink } from "@/lib/churn";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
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

const PAGE_SIZE = 4;

export async function ChurnAlertCard({ page = 1 }: { page?: number }) {
  const activations = await prisma.activation.findMany({
    where: {
      tanggalBerakhir: { not: null },
      statusAktivasi: { not: "KEDALUWARSA" },
    },
    orderBy: { tanggalBerakhir: "asc" },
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
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const totalPages = Math.max(1, Math.ceil(risky.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visible = risky.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function pageHref(p: number) {
    return `/dashboard?churnPage=${p}#peringatan-churn`;
  }

  return (
    <div id="peringatan-churn" className="rounded-lg border border-border bg-card p-5">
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
          <div className="flex flex-col divide-y divide-border">
            {visible.map(({ activation, risk, daysLeft }) => {
              const phone = activation.school.followUps[0]?.customerPhone;
              const message = `Halo, kami dari Pijar Sekolah ingin menginformasikan bahwa langganan ${activation.school.schoolName} akan segera berakhir. Mohon konfirmasi untuk perpanjangan.`;

              return (
                <div key={activation.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">
                      {activation.school.schoolName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {churnReasonTemplate(risk, daysLeft)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Badge variant={RISK_VARIANT[risk]}>{RISK_LABEL[risk]}</Badge>
                    {phone && (
                      <Link
                        href={whatsappLink(phone, message)}
                        target="_blank"
                        className={buttonVariants({ variant: "outline", size: "sm" })}
                      >
                        Hubungi
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {totalPages > 1 && (
            <Pagination className="mx-0 mt-3 w-auto justify-end">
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
          )}
        </>
      )}
    </div>
  );
}
