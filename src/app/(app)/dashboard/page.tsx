import type { Prisma, Regional, Witel } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { PipelineOverview } from "@/components/dashboard/pipeline-overview";
import { RegionalBreakdown } from "@/components/dashboard/regional-breakdown";
import { WitelBreakdown } from "@/components/dashboard/witel-breakdown";
import { DashboardFilter } from "@/components/dashboard/dashboard-filter";
import { ChurnAlertCard } from "@/components/shared/churn-alert-card";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { ActiveSchoolsTrend } from "@/components/dashboard/active-schools-trend";
import { AddActivityDialog } from "@/components/dashboard/add-activity-dialog";

function parseDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{
    regional?: string;
    witel?: string;
    pic?: string;
    from?: string;
    to?: string;
    churnPage?: string;
  }>;
}) {
  const params = await searchParams;
  const regional = params.regional as Regional | undefined;
  const witel = params.witel as Witel | undefined;
  const pic = params.pic;
  const from = parseDate(params.from);
  const to = parseDate(params.to);
  const churnPage = Number(params.churnPage) || 1;
  const dateRange = from ? { gte: from, ...(to && { lte: to }) } : undefined;

  const schoolWhere: Prisma.SchoolWhereInput = {
    ...(regional && { regional }),
    ...(witel && { witel }),
  };
  const followUpWhere: Prisma.FollowUpWhereInput = {
    ...(regional && { regional }),
    ...(witel && { witel }),
    ...(pic && { picName: pic }),
    ...(dateRange && { fuDate: dateRange }),
  };
  const orderWhere: Prisma.OrderWhereInput = {
    ...(regional && { regional }),
    ...(witel && { witel }),
  };
  const activationWhere: Prisma.ActivationWhereInput = {
    ...(regional && { regional }),
    ...(witel && { witel }),
  };

  const [schools, picRows] = await Promise.all([
    prisma.school.findMany({
      select: { npsn: true, schoolName: true },
      orderBy: { schoolName: "asc" },
    }),
    prisma.followUp.findMany({
      select: { picName: true },
      distinct: ["picName"],
      orderBy: { picName: "asc" },
    }),
  ]);
  const pics = picRows.map((r) => r.picName);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ringkasan performa dan pipeline penjualan Pijar Sekolah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DashboardFilter pics={pics} />
          <AddActivityDialog schools={schools} />
        </div>
      </div>

      <SummaryCards where={schoolWhere} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PipelineOverview where={followUpWhere} />
        <ChurnAlertCard page={churnPage} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentActivity followUpWhere={followUpWhere} orderWhere={orderWhere} />
        <ActiveSchoolsTrend where={activationWhere} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RegionalBreakdown where={schoolWhere} />
        <WitelBreakdown where={schoolWhere} />
      </div>
    </div>
  );
}
