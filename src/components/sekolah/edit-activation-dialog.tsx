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
import { UpdateActivationForm } from "@/components/sekolah/update-activation-form";

export function EditActivationDialog({
  npsn,
  currentTipeAktivasi,
  currentPeriode,
  currentStatusPembayaran,
  currentStatusAktivasi,
  currentStatusWfm,
  currentStatusBimtek,
  currentTanggalBerakhir,
}: {
  npsn: string;
  currentTipeAktivasi?: string;
  currentPeriode?: string;
  currentStatusPembayaran?: string;
  currentStatusAktivasi?: string;
  currentStatusWfm?: string;
  currentStatusBimtek?: string;
  currentTanggalBerakhir?: Date | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setOpen(true)}
        aria-label="Edit Status Aktivasi"
      >
        <Pencil className="size-3.5" />
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Update Status Aktivasi</DialogTitle>
        </DialogHeader>
        <UpdateActivationForm
          npsn={npsn}
          currentTipeAktivasi={currentTipeAktivasi}
          currentPeriode={currentPeriode}
          currentStatusPembayaran={currentStatusPembayaran}
          currentStatusAktivasi={currentStatusAktivasi}
          currentStatusWfm={currentStatusWfm}
          currentStatusBimtek={currentStatusBimtek}
          currentTanggalBerakhir={currentTanggalBerakhir}
        />
      </DialogContent>
    </Dialog>
  );
}
