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
import { UpdateFollowUpForm } from "@/components/sekolah/update-follow-up-form";

export function EditPipelineDialog({
  npsn,
  currentStatusProduct,
  currentFuDate,
}: {
  npsn: string;
  currentStatusProduct?: string;
  currentFuDate?: Date;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={() => setOpen(true)}
        aria-label="Edit Aktivitas Follow Up"
      >
        <Pencil className="size-3.5" />
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Update Aktivitas Follow Up</DialogTitle>
        </DialogHeader>
        <UpdateFollowUpForm
          npsn={npsn}
          currentStatusProduct={currentStatusProduct}
          currentFuDate={currentFuDate}
        />
      </DialogContent>
    </Dialog>
  );
}
