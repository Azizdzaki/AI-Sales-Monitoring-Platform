import { getCurrentUser } from "@/lib/auth";
import { NotificationPopover } from "@/components/layout/notification-popover";
import { ProfileDialog } from "@/components/layout/profile-dialog";

export async function Topbar() {
  const user = await getCurrentUser();

  return (
    <header className="flex h-16 items-center justify-end gap-4 border-b border-border px-6">
      <NotificationPopover />
      <ProfileDialog
        name={user?.name ?? "Pengguna"}
        email={user?.email ?? "-"}
        phone={user?.phone ?? null}
        role={user?.role ?? "PRESALES"}
        regional={user?.regional ?? null}
        witel={user?.witel ?? null}
      />
    </header>
  );
}
