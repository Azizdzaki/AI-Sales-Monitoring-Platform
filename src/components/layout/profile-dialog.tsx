"use client";

import { useActionState, useState } from "react";
import { updateProfile } from "@/app/(app)/profile/actions";
import { REGIONAL_LABEL, WITEL_LABEL, ROLE_LABEL } from "@/lib/enum-labels";
import { UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ProfileDialog({
  name,
  email,
  phone,
  role,
  regional,
  witel,
}: {
  name: string;
  email: string;
  phone: string | null;
  role: string;
  regional: string | null;
  witel: string | null;
}) {
  const isManagement = role === "MANAGEMENT";
  const [open, setOpen] = useState(false);
  const [regionalValue, setRegionalValue] = useState(regional ?? "");
  const [witelValue, setWitelValue] = useState(witel ?? "");
  const [state, formAction, isPending] = useActionState(updateProfile, {
    error: null,
    success: false,
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-md p-1 hover:bg-muted"
      >
        <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <UserRound className="size-4" />
        </div>
        <div className="text-left leading-tight">
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{ROLE_LABEL[role]}</p>
        </div>
      </button>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Profile Saya</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Nama</Label>
            <Input id="name" name="name" defaultValue={name} required />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Email</Label>
            <Input value={email} disabled />
            <p className="text-xs text-muted-foreground">Email tidak dapat diubah.</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Nomor Telepon</Label>
            <Input id="phone" name="phone" defaultValue={phone ?? ""} placeholder="Contoh: 628123456789" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Role</Label>
            <Input value={ROLE_LABEL[role]} disabled />
            <p className="text-xs text-muted-foreground">
              Role hanya dapat diubah oleh Management.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="regional">Regional</Label>
            {isManagement ? (
              <Select
                name="regional"
                value={regionalValue}
                onValueChange={(value) => setRegionalValue(value ?? "")}
              >
                <SelectTrigger id="regional" className="w-full">
                  <SelectValue placeholder="Belum diatur" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(REGIONAL_LABEL).map((raw) => (
                    <SelectItem key={raw} value={raw}>
                      {raw}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <>
                <Input value={regionalValue || "Belum diatur"} disabled />
                <p className="text-xs text-muted-foreground">
                  Regional hanya dapat diubah oleh Management.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="witel">Witel</Label>
            {isManagement ? (
              <Select
                name="witel"
                value={witelValue}
                onValueChange={(value) => setWitelValue(value ?? "")}
              >
                <SelectTrigger id="witel" className="w-full">
                  <SelectValue placeholder="Belum diatur" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(WITEL_LABEL).map((raw) => (
                    <SelectItem key={raw} value={raw}>
                      {raw}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <>
                <Input value={witelValue || "Belum diatur"} disabled />
                <p className="text-xs text-muted-foreground">
                  Witel hanya dapat diubah oleh Management.
                </p>
              </>
            )}
          </div>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">Profile berhasil diperbarui.</p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
