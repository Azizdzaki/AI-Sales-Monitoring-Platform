const BAR_COLORS = [
  "#0f9d8c",
  "#3b9eff",
  "#a855f7",
  "#f59e0b",
  "#22c55e",
  "#ef4444",
  "#6366f1",
  "#ec4899",
];

const GRID_LINES = 4;
const BAR_SLOT_WIDTH = 64;
const CHART_HEIGHT = 192;

function niceMax(value: number) {
  if (value <= 0) return 5;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = magnitude / 2 || 1;
  return Math.ceil(value / step) * step;
}

export function CountBarChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  if (data.length === 0) {
    return <p className="py-10 text-center text-sm text-muted-foreground">Belum ada data.</p>;
  }

  const rawMax = Math.max(...data.map((d) => d.value));
  const chartMax = niceMax(rawMax);
  const gridValues = Array.from({ length: GRID_LINES + 1 }, (_, i) =>
    Math.round((chartMax / GRID_LINES) * i)
  ).reverse();

  return (
    <div className="relative pl-9">
      <div
        className="absolute left-0 flex w-9 flex-col justify-between text-right text-[11px] text-muted-foreground"
        style={{ top: 0, height: CHART_HEIGHT }}
      >
        {gridValues.map((value) => (
          <span key={value}>{value}</span>
        ))}
      </div>

      <div className="overflow-x-auto">
        <div
          className="relative flex items-end gap-2 border-b border-border"
          style={{ height: CHART_HEIGHT, minWidth: data.length * BAR_SLOT_WIDTH }}
        >
          {gridValues.map((value, i) => (
            <div
              key={value}
              className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-border/70"
              style={{ bottom: `${(i / GRID_LINES) * 100}%` }}
            />
          ))}

          {data.map((d, i) => {
            const heightPct = chartMax > 0 ? (d.value / chartMax) * 100 : 0;
            return (
              <div
                key={d.label}
                className="z-10 flex h-full shrink-0 flex-col items-center justify-end"
                style={{ width: BAR_SLOT_WIDTH }}
              >
                <span className="mb-1 text-[11px] font-medium text-foreground">{d.value}</span>
                <div
                  className="w-full max-w-10 rounded-t-sm transition-all"
                  style={{
                    height: `${Math.max(heightPct, d.value > 0 ? 2 : 0)}%`,
                    backgroundColor: BAR_COLORS[i % BAR_COLORS.length],
                  }}
                  title={`${d.label}: ${d.value}`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex gap-2" style={{ minWidth: data.length * BAR_SLOT_WIDTH }}>
          {data.map((d) => (
            <div
              key={d.label}
              className="mt-2 shrink-0 truncate text-center text-[11px] text-muted-foreground"
              style={{ width: BAR_SLOT_WIDTH }}
              title={d.label}
            >
              {d.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
