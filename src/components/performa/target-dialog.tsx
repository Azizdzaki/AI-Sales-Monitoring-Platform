"use client";

import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { upsertTarget } from "@/app/(app)/performa/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const MONTH_LABEL = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function TargetDialog({
  userId,
  userName,
  currentMonth,
  currentYear,
  currentTargetDeal,
  currentTargetFollowUp,
  trigger,
}: {
  userId: string;
  userName?: string;
  currentMonth: number;
  currentYear: number;
  currentTargetDeal?: number;
  currentTargetFollowUp?: number;
  trigger?: "icon" | "button";
}) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(String(currentMonth));
  const [state, formAction, isPending] = useActionState(upsertTarget, {
    error: null,
    success: false,
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {trigger === "icon" ? (
        <DialogTrigger
          render={
            <Button variant="ghost" size="icon-sm" aria-label="Atur Target">
              <Plus className="size-3.5" />
            </Button>
          }
        />
      ) : (
        <DialogTrigger
          render={
            <Button size="sm">
              <Plus className="size-4" />
              Tambah Target
            </Button>
          }
        />
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            Atur Target Bulanan{userName ? ` — ${userName}` : ""}
          </DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <input type="hidden" name="userId" value={userId} />
          <input type="hidden" name="year" value={currentYear} />

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="month">Bulan</Label>
            <Select name="month" value={month} onValueChange={(v) => setMonth(v ?? String(currentMonth))}>
              <SelectTrigger id="month" className="w-full">
                <SelectValue placeholder="Pilih Bulan" />
              </SelectTrigger>
              <SelectContent>
                {MONTH_LABEL.map((label, idx) => (
                  <SelectItem key={label} value={String(idx + 1)}>
                    {label} {currentYear}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="targetDeal">Target Deal</Label>
            <Input
              id="targetDeal"
              name="targetDeal"
              type="number"
              min={0}
              defaultValue={currentTargetDeal ?? 0}
              required
            />
            <p className="text-xs text-muted-foreground">
              Jumlah sekolah yang harus mencapai tahap Deal/Recurring bulan ini.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="targetFollowUp">Target Follow Up</Label>
            <Input
              id="targetFollowUp"
              name="targetFollowUp"
              type="number"
              min={0}
              defaultValue={currentTargetFollowUp ?? 0}
              required
            />
            <p className="text-xs text-muted-foreground">
              Jumlah minimal follow up yang harus dicatat bulan ini.
            </p>
          </div>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">Target berhasil disimpan.</p>
          )}

          <Button type="submit" disabled={isPending}>
            {isPending ? "Menyimpan..." : "Simpan Target"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
