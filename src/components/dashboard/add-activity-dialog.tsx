"use client";

import { useActionState, useState } from "react";
import { Plus } from "lucide-react";
import { addActivity } from "@/app/(app)/dashboard/actions";
import { STATUS_PRODUCT_LABEL, STATUS_AKTIVASI_LABEL } from "@/lib/enum-labels";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { SchoolCombobox } from "@/components/dashboard/school-combobox";

function EnumSelect({
  name,
  label,
  labelMap,
  required = true,
}: {
  name: string;
  label: string;
  labelMap: Record<string, string>;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Select name={name} required={required}>
        <SelectTrigger id={name} className="w-full">
          <SelectValue placeholder={`Pilih ${label}`} />
        </SelectTrigger>
        <SelectContent>
          {Object.values(labelMap).map((raw) => (
            <SelectItem key={raw} value={raw}>
              {raw}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function AddActivityDialog({
  schools,
}: {
  schools: { npsn: string; schoolName: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [npsn, setNpsn] = useState("");
  const [state, formAction, isPending] = useActionState(addActivity, {
    error: null,
    success: false,
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setNpsn("");
      }}
    >
      <DialogTrigger
        render={
          <Button size="sm">
            <Plus className="size-4" />
            Tambah Aktivitas
          </Button>
        }
      />
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Tambah Aktivitas Follow Up</DialogTitle>
        </DialogHeader>

        <form action={formAction} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>Sekolah</Label>
            <SchoolCombobox schools={schools} value={npsn} onChange={setNpsn} />
            <input type="hidden" name="npsn" value={npsn} />
          </div>

          <EnumSelect name="statusProduct" label="Tahap Funnel" labelMap={STATUS_PRODUCT_LABEL} />
          <EnumSelect
            name="statusAktivasi"
            label="Status Aktivasi (opsional)"
            labelMap={STATUS_AKTIVASI_LABEL}
            required={false}
          />

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fuDate">Tanggal Follow Up</Label>
            <Input
              id="fuDate"
              name="fuDate"
              type="date"
              defaultValue={new Date().toISOString().slice(0, 10)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="hasilFu">Hasil Follow Up</Label>
            <Textarea
              id="hasilFu"
              name="hasilFu"
              placeholder="Catat hasil follow up hari ini..."
              required
              rows={3}
            />
          </div>

          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state.success && (
            <p className="text-sm text-emerald-600">Aktivitas berhasil dicatat.</p>
          )}

          <Button type="submit" disabled={isPending || !npsn}>
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
