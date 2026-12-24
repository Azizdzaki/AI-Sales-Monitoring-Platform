"use client";

import { useActionState, useState } from "react";
import { Settings } from "lucide-react";
import { updateNotificationPrefs } from "@/app/(app)/profile/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function SettingRow({
  name,
  label,
  description,
  defaultChecked,
}: {
  name: string;
  label: string;
  description: string;
  defaultChecked: boolean;
}) {
  const [checked, setChecked] = useState(defaultChecked);

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div>
        <Label htmlFor={name}>{label}</Label>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch
        id={name}
        name={name}
        checked={checked}
        onCheckedChange={(v) => setChecked(v)}
      />
    </div>
  );
}

export function SettingsDialog({
  notifyEmail,
  notifyWeeklyRecap,
}: {
  notifyEmail: boolean;
  notifyWeeklyRecap: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(updateNotificationPrefs, {
    error: null,
    success: false,
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        className="justify-start gap-3 px-3 text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        <Settings className="size-4" />
        Pengaturan
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pengaturan</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col">
          <div className="divide-y divide-border">
            <SettingRow
              name="notifyEmail"
              label="Notifikasi Email"
              description="Terima ringkasan aktivitas via email"
              defaultChecked={notifyEmail}
            />
            <SettingRow
              name="notifyWeeklyRecap"
              label="Laporan Mingguan"
              description="Kirim rekap performa setiap Senin"
              defaultChecked={notifyWeeklyRecap}
            />
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            Untuk mengubah nama, Regional, atau Witel, buka menu Profile (klik nama kamu di pojok
            kanan atas).
          </p>

          {state.error && <p className="mt-2 text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="mt-2 text-sm text-emerald-600">Pengaturan berhasil disimpan.</p>
          )}

          <Button type="submit" disabled={isPending} className="mt-4">
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
