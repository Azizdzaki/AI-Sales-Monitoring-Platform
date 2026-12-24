import type { Prisma, StatusProduct } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, canEditSchool } from "@/lib/auth";
import { STATUS_PRODUCT_LABEL } from "@/lib/enum-labels";
import { cn } from "@/lib/utils";
import { KanbanColumn, type KanbanCardData } from "@/components/pipeline/kanban-column";

// Semua tahap funnel bisa di-update kapan saja (termasuk Reject/Recurring/
// Others) — mis. sekolah Recurring yang restart siklus kontrak baru, atau
// Reject yang ternyata lanjut lagi. "Lihat Detail" tetap tersedia sebagai
// link sekunder di tiap card, bukan lagi pengganti Update Status.
const STAGES: { value: StatusProduct; headerColor: string; dotColor: string }[] = [
  { value: "INISIASI", headerColor: "bg-zinc-500", dotColor: "bg-zinc-500" },
  { value: "SOSIALISASI", headerColor: "bg-blue-500", dotColor: "bg-blue-500" },
  { value: "PROPOSAL", headerColor: "bg-amber-500", dotColor: "bg-amber-500" },
  { value: "DEAL", headerColor: "bg-orange-500", dotColor: "bg-orange-500" },
  { value: "DELIVERY", headerColor: "bg-emerald-600", dotColor: "bg-emerald-600" },
  { value: "REJECT", headerColor: "bg-red-500", dotColor: "bg-red-500" },
  { value: "RECURRING", headerColor: "bg-teal-600", dotColor: "bg-teal-600" },
  { value: "OTHERS", headerColor: "bg-slate-500", dotColor: "bg-slate-500" },
];

function daysAgo(date: Date) {
  const diff = Date.now() - date.getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export async function KanbanBoard({ where }: { where: Prisma.FollowUpWhereInput }) {
  const [followUps, user] = await Promise.all([
    prisma.followUp.findMany({
      where,
      orderBy: { fuDate: "desc" },
      include: { school: true },
      distinct: ["npsn"],
    }),
    getCurrentUser(),
  ]);

  const grouped = new Map<StatusProduct, KanbanCardData[]>();
  for (const stage of STAGES) grouped.set(stage.value, []);
  for (const fu of followUps) {
    grouped.get(fu.statusProduct)?.push({
      npsn: fu.npsn,
      schoolName: fu.school.schoolName,
      picName: fu.picName,
      daysInStage: daysAgo(fu.fuDate),
      dotColor: STAGES.find((s) => s.value === fu.statusProduct)?.dotColor ?? "bg-muted-foreground",
      statusProduct: fu.statusProduct,
      fuDate: fu.fuDate,
      canEdit: user ? canEditSchool(user, fu.school.assignedUserId) : false,
    });
  }
  // Follow up paling lama (belum ditindaklanjuti) ditaruh di atas supaya
  // jadi prioritas perhatian AM/Presales, bukan aktivitas terbaru.
  for (const items of grouped.values()) {
    items.sort((a, b) => b.daysInStage - a.daysInStage);
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {STAGES.map((stage) => {
        const items = grouped.get(stage.value) ?? [];

        return (
          <div key={stage.value} className="flex w-72 shrink-0 flex-col gap-3">
            <div
              className={cn(
                "flex items-center justify-between rounded-md px-3 py-2 text-xs font-semibold text-white",
                stage.headerColor
              )}
            >
              <span className="uppercase tracking-wide">{STATUS_PRODUCT_LABEL[stage.value]}</span>
              <span className="rounded-full bg-white/25 px-2 py-0.5">{items.length}</span>
            </div>

            <KanbanColumn items={items} />
          </div>
        );
      })}
    </div>
  );
}
