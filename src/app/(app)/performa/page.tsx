import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ChurnAlertTable } from "@/components/shared/churn-alert-table";
import { AllPerformanceTable } from "@/components/performa/all-performance-table";
import { MyPerformanceCard } from "@/components/performa/my-performance-card";
import { PerformaFilter } from "@/components/performa/performa-filter";
import { TargetDialog } from "@/components/performa/target-dialog";

function parseDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

export default async function PerformaPage({
  searchParams,
}: {
  searchParams: Promise<{
    from?: string;
    to?: string;
    userId?: string;
    risk?: string;
    churnPage?: string;
    perfPage?: string;
    myMonth?: string;
    myYear?: string;
    perfMonth?: string;
    perfYear?: string;
  }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/dashboard");

  const params = await searchParams;
  const from = parseDate(params.from);
  const to = parseDate(params.to);
  const fuDateRange = from ? { gte: from, ...(to && { lte: to }) } : undefined;
  const userId = params.userId;
  const risk = params.risk;
  const churnPage = Number(params.churnPage) || 1;
  const perfPage = Number(params.perfPage) || 1;

  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const myMonth = Number(params.myMonth) || month;
  const myYear = Number(params.myYear) || year;

  // Bulan tabel Performa per Account Manager: pilihan eksplisit, kalau tidak ada
  // ikut bulan awal rentang tanggal filter, kalau tidak ada juga pakai bulan berjalan.
  const requestedPerfMonth = Number(params.perfMonth);
  const perfMonth =
    Number.isInteger(requestedPerfMonth) && requestedPerfMonth >= 1 && requestedPerfMonth <= 12
      ? requestedPerfMonth
      : from
        ? from.getMonth() + 1
        : month;
  const requestedPerfYear = Number(params.perfYear);
  const perfYear =
    Number.isInteger(requestedPerfYear) && requestedPerfYear >= 2020
      ? requestedPerfYear
      : from
        ? from.getFullYear()
        : year;

  const users = await prisma.user.findMany({
    where: { role: { in: ["AM", "PRESALES"] } },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Performa & Insight</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Peringatan churn, target, dan performa tim sales Pijar Sekolah.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PerformaFilter users={users} />
          <TargetDialog
            userId={user.id}
            currentMonth={month}
            currentYear={year}
          />
        </div>
      </div>

      <ChurnAlertTable userId={userId} risk={risk} page={churnPage} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AllPerformanceTable
          month={perfMonth}
          year={perfYear}
          fuDateRange={fuDateRange}
          rangeParams={{ from: params.from, to: params.to }}
          userId={userId}
          page={perfPage}
        />
        <MyPerformanceCard userId={user.id} month={myMonth} year={myYear} />
      </div>
    </div>
  );
}
