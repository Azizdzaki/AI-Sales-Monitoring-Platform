import type { Regional, Witel, StatusAktivasi } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SekolahSummaryCards } from "@/components/sekolah/sekolah-summary-cards";
import { SekolahFilter } from "@/components/sekolah/sekolah-filter";
import { SekolahTable } from "@/components/sekolah/sekolah-table";
import { AddSchoolDialog } from "@/components/sekolah/add-school-dialog";

export default async function SekolahPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    status?: string;
    regional?: string;
    witel?: string;
    pic?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  const picRows = await prisma.followUp.findMany({
    select: { picName: true },
    distinct: ["picName"],
    orderBy: { picName: "asc" },
  });
  const pics = picRows.map((r) => r.picName);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Sekolah</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Daftar sekolah yang terdaftar di sistem Pijar Sekolah.
          </p>
        </div>
        <AddSchoolDialog />
      </div>

      <SekolahSummaryCards where={{}} />

      <SekolahFilter pics={pics} />

      <SekolahTable
        search={params.q}
        status={params.status as StatusAktivasi | undefined}
        regional={params.regional as Regional | undefined}
        witel={params.witel as Witel | undefined}
        pic={params.pic}
        page={page}
      />
    </div>
  );
}
