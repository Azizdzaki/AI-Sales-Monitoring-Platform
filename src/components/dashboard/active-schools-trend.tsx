import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

const MONTH_LABEL = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

const GRID_LINES = 4;
const MONTH_SLOT_WIDTH = 72;
const CHART_HEIGHT = 224; // disamakan dengan tinggi card Aktivitas Terbaru (5 baris tabel)
const PADDING_TOP = 16;
const PADDING_BOTTOM = 28;

function niceMax(value: number) {
  if (value <= 0) return 10;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = magnitude / 2;
  return Math.ceil(value / step) * step;
}

export async function ActiveSchoolsTrend({ where }: { where: Prisma.ActivationWhereInput }) {
  const activations = await prisma.activation.findMany({
    where: { ...where, statusAktivasi: "SUDAH_AKTIF" },
    select: { tanggalPengajuan: true },
    orderBy: { tanggalPengajuan: "asc" },
  });

  const monthMap = new Map<string, number>();
  for (const a of activations) {
    const key = `${a.tanggalPengajuan.getFullYear()}-${a.tanggalPengajuan.getMonth()}`;
    monthMap.set(key, (monthMap.get(key) ?? 0) + 1);
  }

  const points = [...monthMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, count]) => {
      const [year, month] = key.split("-").map(Number);
      return { label: MONTH_LABEL[month], year, count };
    });

  let running = 0;
  const cumulative = points.map((p) => {
    running += p.count;
    return { ...p, total: running };
  });

  if (cumulative.length < 2) {
    return (
      <div className="rounded-lg border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">Tren Sekolah Aktif</h2>
        <p className="mb-4 text-xs text-muted-foreground">
          Akumulasi aktivasi berstatus Sudah Aktif per bulan
        </p>
        <p className="py-10 text-center text-sm text-muted-foreground">
          Data historis belum cukup untuk menampilkan tren.
        </p>
      </div>
    );
  }

  const chartMax = niceMax(Math.max(...cumulative.map((p) => p.total)));
  const gridValues = Array.from({ length: GRID_LINES + 1 }, (_, i) =>
    Math.round((chartMax / GRID_LINES) * i)
  ).reverse();

  const plotHeight = CHART_HEIGHT - PADDING_TOP - PADDING_BOTTOM;
  const plotWidth = cumulative.length * MONTH_SLOT_WIDTH;

  function xFor(i: number) {
    return MONTH_SLOT_WIDTH / 2 + i * MONTH_SLOT_WIDTH;
  }
  function yFor(total: number) {
    const ratio = chartMax > 0 ? total / chartMax : 0;
    return PADDING_TOP + plotHeight - ratio * plotHeight;
  }

  const linePath = cumulative
    .map((p, i) => `${i === 0 ? "M" : "L"}${xFor(i)},${yFor(p.total)}`)
    .join(" ");

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h2 className="text-sm font-semibold text-foreground">Tren Sekolah Aktif</h2>
      <p className="mb-4 text-xs text-muted-foreground">
        Akumulasi aktivasi berstatus Sudah Aktif per bulan — geser untuk lihat semua
      </p>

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

            {cumulative.map((p, i) => (
              <circle
                key={`${p.label}-${p.year}`}
                cx={xFor(i)}
                cy={yFor(p.total)}
                r="4.5"
                className="fill-primary"
                stroke="var(--color-card)"
                strokeWidth="2"
              />
            ))}
          </svg>

          <div className="flex" style={{ minWidth: plotWidth }}>
            {cumulative.map((p) => (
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

      <p className="mt-2 text-xs text-muted-foreground">
        Total {cumulative[cumulative.length - 1].total} sekolah aktif
      </p>
    </div>
  );
}
