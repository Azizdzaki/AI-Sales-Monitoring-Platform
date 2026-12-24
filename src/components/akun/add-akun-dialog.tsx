"use client";

import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { createAccount } from "@/app/(app)/akun/actions";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";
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

const CREATABLE_ROLES = [
  { value: "PRESALES", label: "Presales" },
  { value: "AM", label: "Account Manager" },
];

const PASSWORD_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%*?";

function generatePassword(length = 14) {
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => PASSWORD_CHARS[b % PASSWORD_CHARS.length]).join("");
}

export function AddAkunDialog() {
  const [open, setOpen] = useState(false);
  // key dinaikkan setiap dialog dibuka supaya form kembali kosong.
  const [formKey, setFormKey] = useState(0);
  const [role, setRole] = useState("PRESALES");
  const [regional, setRegional] = useState("");
  const [witel, setWitel] = useState("");
  const [password, setPassword] = useState("");
  const [state, formAction, isPending] = useActionState(createAccount, {
    error: null,
    success: false,
  });

  function handleOpenChange(next: boolean) {
    if (next) {
      setFormKey((k) => k + 1);
      setRole("PRESALES");
      setRegional("");
      setWitel("");
      setPassword("");
    }
    setOpen(next);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Button size="sm" onClick={() => handleOpenChange(true)}>
        <Plus className="size-4" />
        Tambah Akun
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Tambah Akun Baru</DialogTitle>
        </DialogHeader>

        <form key={formKey} action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-name">Nama</Label>
            <Input id="add-name" name="name" required />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-email">Email</Label>
            <Input id="add-email" name="email" type="email" required autoComplete="off" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-password">Password</Label>
            <div className="flex gap-2">
              <Input
                id="add-password"
                name="password"
                type="text"
                minLength={8}
                required
                autoComplete="off"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={() => setPassword(generatePassword())}>
                Buat acak
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Minimal 8 karakter. Catat password ini dan berikan ke pemilik akun, karena tidak bisa
              dilihat lagi setelah dialog ditutup.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-phone">Nomor Telepon</Label>
            <Input id="add-phone" name="phone" placeholder="Contoh: 628123456789" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-role">Role</Label>
            <Select name="role" value={role} onValueChange={(v) => setRole(v ?? "PRESALES")}>
              <SelectTrigger id="add-role" className="w-full">
                <SelectValue placeholder="Pilih Role" />
              </SelectTrigger>
              <SelectContent>
                {CREATABLE_ROLES.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="add-regional">Regional</Label>
            <Select name="regional" value={regional} onValueChange={(v) => setRegional(v ?? "")}>
              <SelectTrigger id="add-regional" className="w-full">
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
            <Label htmlFor="add-witel">Witel</Label>
            <Select name="witel" value={witel} onValueChange={(v) => setWitel(v ?? "")}>
              <SelectTrigger id="add-witel" className="w-full">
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

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">
              Akun berhasil dibuat. Akun langsung aktif dan bisa dipakai login.
            </p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Membuat akun..." : "Buat Akun"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
