import type { Prisma, Regional, Witel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { KanbanBoard } from "@/components/pipeline/kanban-board";
import { FunnelSummary } from "@/components/pipeline/funnel-summary";
import { PipelineFilter } from "@/components/pipeline/pipeline-filter";

function parseDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

export default async function PipelinePage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    regional?: string;
    witel?: string;
    pic?: string;
    from?: string;
    to?: string;
  }>;
}) {
  const params = await searchParams;
  const regional = params.regional as Regional | undefined;
  const witel = params.witel as Witel | undefined;
  const pic = params.pic;
  const search = params.q;
  const from = parseDate(params.from);
  const to = parseDate(params.to);
  const dateRange = from ? { gte: from, ...(to && { lte: to }) } : undefined;

  const where: Prisma.FollowUpWhereInput = {
    ...(regional && { regional }),
    ...(witel && { witel }),
    ...(pic && { picName: pic }),
    ...(dateRange && { fuDate: dateRange }),
    ...(search && {
      school: {
        OR: [
          { schoolName: { contains: search, mode: "insensitive" } },
          { npsn: { contains: search } },
        ],
      },
    }),
  };

  const picRows = await prisma.followUp.findMany({
    select: { picName: true },
    distinct: ["picName"],
    orderBy: { picName: "asc" },
  });
  const pics = picRows.map((r) => r.picName);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Pipeline Monitor</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Posisi setiap sekolah di funnel penjualan.
        </p>
      </div>

      <PipelineFilter pics={pics} />

      <KanbanBoard where={where} />

      <FunnelSummary where={where} />
    </div>
  );
}
