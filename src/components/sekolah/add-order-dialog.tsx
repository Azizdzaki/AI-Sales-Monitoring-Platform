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
import { AddOrderForm } from "@/components/sekolah/add-order-form";

export function AddOrderDialog({
  npsn,
  currentJenjang,
  currentStatusOrder,
  currentNoOrder,
  currentOrderDate,
}: {
  npsn: string;
  currentJenjang?: string;
  currentStatusOrder?: string;
  currentNoOrder?: string;
  currentOrderDate?: Date | null;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="ghost" size="icon-sm" onClick={() => setOpen(true)} aria-label="Catat Order Baru">
        <Pencil className="size-3.5" />
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Catat Order Baru</DialogTitle>
        </DialogHeader>
        <AddOrderForm
          npsn={npsn}
          currentJenjang={currentJenjang}
          currentStatusOrder={currentStatusOrder}
          currentNoOrder={currentNoOrder}
          currentOrderDate={currentOrderDate}
        />
      </DialogContent>
    </Dialog>
  );
}
