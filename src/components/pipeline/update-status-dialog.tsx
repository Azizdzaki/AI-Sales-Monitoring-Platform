"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { UpdateFollowUpForm } from "@/components/sekolah/update-follow-up-form";

export function UpdateStatusDialog({
  npsn,
  schoolName,
  currentStatusProduct,
  currentFuDate,
}: {
  npsn: string;
  schoolName: string;
  currentStatusProduct?: string;
  currentFuDate?: Date;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="outline" size="sm" className="mt-2 w-full" onClick={() => setOpen(true)}>
        Update Aktivitas Follow Up
      </Button>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Update Aktivitas Follow Up — {schoolName}</DialogTitle>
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
