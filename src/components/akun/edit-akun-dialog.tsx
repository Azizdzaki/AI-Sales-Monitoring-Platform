"use client";

import { useActionState, useState } from "react";
import type { User } from "@prisma/client";
import { updateAccount } from "@/app/(app)/akun/actions";
import { ROLE_LABEL, REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";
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

export function EditAkunDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState(user.role);
  const [regional, setRegional] = useState(user.regional ? REGIONAL_LABEL[user.regional] : "");
  const [witel, setWitel] = useState(user.witel ? WITEL_LABEL[user.witel] : "");
  const boundAction = updateAccount.bind(null, user.id);
  const [state, formAction, isPending] = useActionState(boundAction, {
    error: null,
    success: false,
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        Edit
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Akun — {user.name}</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Nama</Label>
            <Input id="name" name="name" defaultValue={user.name} required />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Email</Label>
            <Input value={user.email} disabled />
            <p className="text-xs text-muted-foreground">Email tidak dapat diubah.</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Nomor Telepon</Label>
            <Input id="phone" name="phone" defaultValue={user.phone ?? ""} placeholder="Contoh: 628123456789" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="role">Role</Label>
            <Select name="role" value={role} onValueChange={(v) => setRole((v ?? "PRESALES") as typeof role)}>
              <SelectTrigger id="role" className="w-full">
                <SelectValue placeholder="Pilih Role" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(ROLE_LABEL).map(([constant, label]) => (
                  <SelectItem key={constant} value={constant}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="regional">Regional</Label>
            <Select name="regional" value={regional} onValueChange={(v) => setRegional(v ?? "")}>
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
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="witel">Witel</Label>
            <Select name="witel" value={witel} onValueChange={(v) => setWitel(v ?? "")}>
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
          </div>

          <p className="text-xs text-muted-foreground">
            Regional/Witel di sini hanya metadata (default filter untuk akun tersebut) — tidak
            membatasi sekolah mana yang bisa dilihat/diedit. Kewenangan edit sekolah ditentukan
            oleh penugasan per sekolah.
          </p>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">Akun berhasil diperbarui.</p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Menyimpan..." : "Simpan Perubahan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
