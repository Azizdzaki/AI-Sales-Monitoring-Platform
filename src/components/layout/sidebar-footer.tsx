import { LogOut } from "lucide-react";
import { logout } from "@/app/logout/actions";
import { getCurrentUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { HelpDialog } from "@/components/layout/help-dialog";
import { SettingsDialog } from "@/components/layout/settings-dialog";

export async function SidebarFooter() {
  const user = await getCurrentUser();

  return (
    <div className="flex flex-col gap-1 px-3 pb-3">
      <HelpDialog />
      <SettingsDialog
        notifyEmail={user?.notifyEmail ?? true}
        notifyWeeklyRecap={user?.notifyWeeklyRecap ?? false}
      />
      <form action={logout}>
        <Button
          type="submit"
          variant="ghost"
          className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-destructive"
        >
          <LogOut className="size-4" />
          Keluar
        </Button>
      </form>
    </div>
  );
}
