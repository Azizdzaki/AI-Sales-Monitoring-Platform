import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { AkunTable } from "@/components/akun/akun-table";
import { AddAkunDialog } from "@/components/akun/add-akun-dialog";

export default async function AkunPage() {
  const user = await getCurrentUser();
  if (!user || user.role !== "MANAGEMENT") {
    redirect("/dashboard");
  }

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Daftar Akun</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Tambah akun baru, serta kelola role, Regional, dan Witel untuk setiap akun.
          </p>
        </div>
        <AddAkunDialog />
      </div>

      <AkunTable users={users} currentUserId={user.id} />
    </div>
  );
}
