"use client";

import { useActionState } from "react";
import { updateKontak } from "@/app/(app)/sekolah/[npsn]/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function UpdateKontakForm({
  npsn,
  currentCustomerName,
  currentCustomerPhone,
  currentPicName,
  currentJumlahSiswa,
  currentJumlahOrangTua,
  currentJumlahGuru,
}: {
  npsn: string;
  currentCustomerName?: string;
  currentCustomerPhone?: string;
  currentPicName?: string;
  currentJumlahSiswa?: number;
  currentJumlahOrangTua?: number;
  currentJumlahGuru?: number;
}) {
  const boundAction = updateKontak.bind(null, npsn);
  const [state, formAction, isPending] = useActionState(boundAction, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customerName">Nama Pelanggan</Label>
        <Input
          id="customerName"
          name="customerName"
          defaultValue={currentCustomerName}
          placeholder="Contoh: Andi Saputra"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="customerPhone">Telepon</Label>
        <Input
          id="customerPhone"
          name="customerPhone"
          defaultValue={currentCustomerPhone}
          placeholder="Contoh: 628123456789"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label>AM</Label>
        <Input value={currentPicName ?? "-"} disabled />
        <p className="text-xs text-muted-foreground">
          AM ditentukan dari penugasan sekolah, tidak bisa diganti di sini.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="jumlahSiswa">Siswa</Label>
          <Input
            id="jumlahSiswa"
            name="jumlahSiswa"
            type="number"
            min={0}
            defaultValue={currentJumlahSiswa ?? 0}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="jumlahOrangTua">Orang Tua</Label>
          <Input
            id="jumlahOrangTua"
            name="jumlahOrangTua"
            type="number"
            min={0}
            defaultValue={currentJumlahOrangTua ?? 0}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="jumlahGuru">Guru</Label>
          <Input
            id="jumlahGuru"
            name="jumlahGuru"
            type="number"
            min={0}
            defaultValue={currentJumlahGuru ?? 0}
          />
        </div>
      </div>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && <p className="text-sm text-emerald-600">Kontak berhasil diperbarui.</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Menyimpan..." : "Simpan Kontak"}
      </Button>
    </form>
  );
}
