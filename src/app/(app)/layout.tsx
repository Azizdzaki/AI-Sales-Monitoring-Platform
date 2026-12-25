import { redirect } from "next/navigation";
import { LayoutDashboard } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { isSessionFromThisBoot } from "@/lib/boot";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { SidebarSummary } from "@/components/layout/sidebar-summary";
import { SidebarFooter } from "@/components/layout/sidebar-footer";
import { Topbar } from "@/components/layout/topbar";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // Sesi dari server yang sudah mati (server dinyalakan ulang) tidak boleh dipakai:
  // hapus sesinya dan minta login lagi.
  if (!(await isSessionFromThisBoot())) {
    redirect("/session-reset");
  }

  const user = await getCurrentUser();

  // Penjaga login. middleware.ts berada di akar proyek sehingga tidak dijalankan
  // Next.js (proyek memakai folder src/), jadi pengecekan dilakukan di sini.
  // Pengecekan ini juga berlaku saat pengecekan ID server dimatikan (Vercel).
  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen">
      <aside className="flex w-64 shrink-0 flex-col border-r border-border py-4">
        <div className="flex items-center gap-2 px-4 pb-4">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <LayoutDashboard className="size-4" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-foreground">Pijar Sales</p>
            <p className="text-xs text-muted-foreground">Monitor - Telkom</p>
          </div>
        </div>

        <SidebarNav isManagement={user?.role === "MANAGEMENT"} />

        <div className="my-4">
          <SidebarSummary />
        </div>

        <div className="mt-auto">
          <SidebarFooter />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-y-auto bg-muted/20 p-6">{children}</main>
      </div>
    </div>
  );
}
