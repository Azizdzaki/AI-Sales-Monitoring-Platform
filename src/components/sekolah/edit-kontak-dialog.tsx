"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UpdateKontakForm } from "@/components/sekolah/update-kontak-form";

export function EditKontakDialog({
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
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="ghost" size="icon-sm" onClick={() => setOpen(true)} aria-label="Edit Kontak">
        <Pencil className="size-3.5" />
      </Button>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Kontak</DialogTitle>
        </DialogHeader>
        <UpdateKontakForm
          npsn={npsn}
          currentCustomerName={currentCustomerName}
          currentCustomerPhone={currentCustomerPhone}
          currentPicName={currentPicName}
          currentJumlahSiswa={currentJumlahSiswa}
          currentJumlahOrangTua={currentJumlahOrangTua}
          currentJumlahGuru={currentJumlahGuru}
        />
      </DialogContent>
    </Dialog>
  );
}
