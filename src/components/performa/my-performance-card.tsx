import { prisma } from "@/lib/prisma";
import type { StatusProduct } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { MonthSelect } from "@/components/performa/month-select";

const MONTH_LABEL = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

const GRID_LINES = 4;
const MONTH_SLOT_WIDTH = 72;
const CHART_HEIGHT = 180;
const PADDING_TOP = 16;
const PADDING_BOTTOM = 28;

function niceMax(value: number) {
  if (value <= 0) return 5;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = magnitude / 2;
  return Math.ceil(value / step) * step;
}

function statusFromProgress(progress: number): { label: string; variant: "default" | "secondary" | "destructive" } {
  if (progress >= 100) return { label: "Tercapai", variant: "default" };
  if (progress >= 70) return { label: "On Track", variant: "secondary" };
  return { label: "At Risk", variant: "destructive" };
}

export async function MyPerformanceCard({
  userId,
  month,
  year,
}: {
  userId: string;
  month: number;
  year: number;
}) {
  const monthStart = new Date(year, month - 1, 1);
  const monthEnd = new Date(year, month, 1);
  const dealWhere = {
    statusProduct: { in: ["DEAL", "RECURRING"] as StatusProduct[] },
    fuDate: { gte: monthStart, lt: monthEnd },
    picUserId: userId,
  };
  const fuWhere = { fuDate: { gte: monthStart, lt: monthEnd }, picUserId: userId };

  const [target, dealCount, followUpCount, allTargets] = await Promise.all([
    prisma.monthlyTarget.findUnique({
      where: { userId_month_year: { userId, month, year } },
    }),
    prisma.followUp.count({ where: dealWhere }),
    prisma.followUp.count({ where: fuWhere }),
    prisma.monthlyTarget.findMany({
      where: { userId },
      orderBy: [{ year: "asc" }, { month: "asc" }],
    }),
  ]);

  const targetDeal = target?.targetDeal ?? 0;
  const targetFollowUp = target?.targetFollowUp ?? 0;
  const dealProgress = targetDeal > 0 ? Math.round((dealCount / targetDeal) * 100) : 0;
  const fuProgress = targetFollowUp > 0 ? Math.round((followUpCount / targetFollowUp) * 100) : 0;
  const status = statusFromProgress(dealProgress);

  const chartPoints = await Promise.all(
    allTargets.map(async (t) => {
      const mStart = new Date(t.year, t.month - 1, 1);
      const mEnd = new Date(t.year, t.month, 1);
      const count = await prisma.followUp.count({
        where: {
          picUserId: userId,
          statusProduct: { in: ["DEAL", "RECURRING"] },
          fuDate: { gte: mStart, lt: mEnd },
        },
      });
      return { label: MONTH_LABEL[t.month - 1], year: t.year, dealCount: count };
    })
  );

  const chartMax = niceMax(Math.max(...chartPoints.map((p) => p.dealCount), 1));
  const gridValues = Array.from({ length: GRID_LINES + 1 }, (_, i) =>
    Math.round((chartMax / GRID_LINES) * i)
  ).reverse();
  const plotHeight = CHART_HEIGHT - PADDING_TOP - PADDING_BOTTOM;
  const plotWidth = chartPoints.length * MONTH_SLOT_WIDTH;

  function xFor(i: number) {
    return MONTH_SLOT_WIDTH / 2 + i * MONTH_SLOT_WIDTH;
  }
  function yFor(value: number) {
    const ratio = chartMax > 0 ? value / chartMax : 0;
    return PADDING_TOP + plotHeight - ratio * plotHeight;
  }
  const linePath = chartPoints
    .map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(p.dealCount)}`)
    .join(" ");

  return (
    <div className="flex flex-col gap-6 rounded-lg border border-border bg-card p-5">
      <div>
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Performa Saya</h2>
            <p className="text-xs text-muted-foreground">Progress target pribadi per bulan</p>
          </div>
          <MonthSelect month={month} year={year} />
        </div>

        {targetDeal === 0 && targetFollowUp === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Belum ada target diatur untuk bulan ini.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Deal</span>
                <span className="text-xs font-medium text-foreground">
                  {dealCount}/{targetDeal}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(100, dealProgress)}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Follow Up</span>
                <span className="text-xs font-medium text-foreground">
                  {followUpCount}/{targetFollowUp}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${Math.min(100, fuProgress)}%` }}
                />
              </div>
            </div>

            {targetDeal > 0 && (
              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-xs text-muted-foreground">Status</span>
                <Badge variant={status.variant}>{status.label}</Badge>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Performa Bulanan</h3>
        <p className="mb-4 text-xs text-muted-foreground">Deal tercapai tiap bulan</p>

        {chartPoints.length < 2 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            Data belum cukup untuk menampilkan tren.
          </p>
        ) : (
          <div className="relative pl-9">
            <div
              className="absolute left-0 flex w-9 flex-col justify-between text-right text-[11px] text-muted-foreground"
              style={{ top: PADDING_TOP, height: plotHeight }}
            >
              {gridValues.map((value) => (
                <span key={value}>{value}</span>
              ))}
            </div>

            <div className="overflow-x-auto">
              <svg
                viewBox={`0 0 ${plotWidth} ${CHART_HEIGHT}`}
                style={{ height: CHART_HEIGHT, minWidth: plotWidth }}
                preserveAspectRatio="none"
              >
                {gridValues.map((value, i) => {
                  const y = PADDING_TOP + (plotHeight / GRID_LINES) * i;
                  return (
                    <line
                      key={value}
                      x1={0}
                      y1={y}
                      x2={plotWidth}
                      y2={y}
                      stroke="var(--color-border)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  );
                })}

                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {chartPoints.map((p, i) => (
                  <circle
                    key={`${p.label}-${p.year}`}
                    cx={xFor(i)}
                    cy={yFor(p.dealCount)}
                    r="4.5"
                    className="fill-primary"
                    stroke="var(--color-card)"
                    strokeWidth="2"
                  />
                ))}
              </svg>

              <div className="flex" style={{ minWidth: plotWidth }}>
                {chartPoints.map((p) => (
                  <div
                    key={`${p.label}-${p.year}`}
                    className="shrink-0 text-center text-[11px] text-muted-foreground"
                    style={{ width: MONTH_SLOT_WIDTH }}
                  >
                    {p.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
