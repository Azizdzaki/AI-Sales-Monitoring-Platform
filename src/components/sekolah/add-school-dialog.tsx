"use client";

import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { addSchool } from "@/app/(app)/sekolah/actions";
import { REGIONAL_LABEL, WITEL_LABEL, JENJANG_LABEL } from "@/lib/enum-labels";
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

export function AddSchoolDialog() {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(addSchool, {
    error: null,
    success: false,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
      }}
    >
      <Button size="sm" onClick={() => setOpen(true)}>
        <Plus className="size-4" />
        Tambah Sekolah
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Tambah Sekolah Baru</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="npsn">NPSN</Label>
            <Input id="npsn" name="npsn" placeholder="Contoh: 20401001" required inputMode="numeric" />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="schoolName">Nama Sekolah</Label>
            <Input
              id="schoolName"
              name="schoolName"
              placeholder="Contoh: SD Negeri 1 Menteng"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="jenjang">Jenjang</Label>
            <Select name="jenjang" required>
              <SelectTrigger id="jenjang" className="w-full">
                <SelectValue placeholder="Pilih Jenjang" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(JENJANG_LABEL).map((raw) => (
                  <SelectItem key={raw} value={raw}>
                    {raw}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="regional">Regional</Label>
            <Select name="regional" required>
              <SelectTrigger id="regional" className="w-full">
                <SelectValue placeholder="Pilih Regional" />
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
            <Select name="witel" required>
              <SelectTrigger id="witel" className="w-full">
                <SelectValue placeholder="Pilih Witel" />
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
            Sekolah baru otomatis masuk tahap &quot;1. Inisiasi&quot; di Pipeline. Status Pipeline,
            Status Aktivasi, Data Order, dan Kontak bisa dilengkapi lewat halaman detail sekolah.
          </p>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">Sekolah berhasil ditambahkan.</p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Menyimpan..." : "Simpan Sekolah"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
