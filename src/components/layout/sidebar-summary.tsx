import { prisma } from "@/lib/prisma";
import { classifyChurnRisk } from "@/lib/churn";

export async function SidebarSummary() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const [totalSekolah, activations, targets] = await Promise.all([
    prisma.school.count(),
    prisma.activation.findMany({
      where: { tanggalBerakhir: { not: null }, statusAktivasi: { not: "KEDALUWARSA" } },
      select: { tanggalBerakhir: true },
    }),
    prisma.monthlyTarget.aggregate({
      where: { month, year },
      _sum: { targetDeal: true },
    }),
  ]);

  const churnRisk = activations.filter(
    (a) => a.tanggalBerakhir && classifyChurnRisk(a.tanggalBerakhir) !== null
  ).length;
  const targetDeal = targets._sum.targetDeal ?? 0;

  return (
    <div className="mx-3 rounded-lg bg-muted/50 p-3">
      <p className="mb-2 text-xs font-medium text-muted-foreground">Ringkasan Harian</p>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-lg font-semibold text-foreground">{totalSekolah}</p>
          <p className="text-[10px] text-muted-foreground">Sekolah</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">{churnRisk}</p>
          <p className="text-[10px] text-muted-foreground">Churn Risk</p>
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">{targetDeal || "—"}</p>
          <p className="text-[10px] text-muted-foreground">Target</p>
        </div>
      </div>
    </div>
  );
}
