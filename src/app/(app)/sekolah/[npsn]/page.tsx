import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser, canEditSchool } from "@/lib/auth";
import { DetailHeader } from "@/components/sekolah/detail-header";
import { DetailPipelineCard } from "@/components/sekolah/detail-pipeline-card";
import { DetailAktivasiCard } from "@/components/sekolah/detail-aktivasi-card";
import { DetailKontakCard } from "@/components/sekolah/detail-kontak-card";
import { DetailOrderCard } from "@/components/sekolah/detail-order-card";
import { HistoryTabs } from "@/components/sekolah/history-tabs";

export default async function SekolahDetailPage({
  params,
}: {
  params: Promise<{ npsn: string }>;
}) {
  const { npsn } = await params;

  const school = await prisma.school.findUnique({
    where: { npsn },
    include: {
      followUps: { orderBy: { fuDate: "desc" } },
      orders: { orderBy: { orderDate: "desc" } },
      activations: { orderBy: { tanggalPengajuan: "desc" } },
    },
  });

  if (!school) notFound();

  const user = await getCurrentUser();
  const canEdit = user ? canEditSchool(user, school.assignedUserId) : false;

  const latestFollowUp = school.followUps[0] ?? null;
  const latestActivation = school.activations[0] ?? null;
  const latestOrder = school.orders[0] ?? null;

  return (
    <div className="flex flex-col gap-6">
      <DetailHeader school={school} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-4">
        <DetailPipelineCard npsn={school.npsn} latestFollowUp={latestFollowUp} canEdit={canEdit} />
        <DetailAktivasiCard npsn={school.npsn} latestActivation={latestActivation} canEdit={canEdit} />
        <DetailOrderCard
          npsn={school.npsn}
          latestOrder={latestOrder}
          jenjang={school.jenjang ?? undefined}
          canEdit={canEdit}
        />
        <DetailKontakCard
          npsn={school.npsn}
          latestFollowUp={latestFollowUp}
          latestActivation={latestActivation}
          canEdit={canEdit}
        />
      </div>

      <HistoryTabs
        followUps={school.followUps}
        orders={school.orders}
        activations={school.activations}
      />
    </div>
  );
}
