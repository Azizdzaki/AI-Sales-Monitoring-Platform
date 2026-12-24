"use client";

import { useActionState } from "react";
import { updateFollowUp } from "@/app/(app)/sekolah/[npsn]/actions";
import { STATUS_PRODUCT_LABEL, STATUS_AKTIVASI_LABEL } from "@/lib/enum-labels";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function EnumSelect({
  name,
  label,
  labelMap,
  defaultValue,
  required = true,
}: {
  name: string;
  label: string;
  labelMap: Record<string, string>;
  defaultValue?: string;
  required?: boolean;
}) {
  const defaultRawValue = defaultValue ? labelMap[defaultValue] : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Select name={name} defaultValue={defaultRawValue} required={required}>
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

export function UpdateFollowUpForm({
  npsn,
  currentStatusProduct,
  currentFuDate,
}: {
  npsn: string;
  currentStatusProduct?: string;
  currentFuDate?: Date;
}) {
  const boundAction = updateFollowUp.bind(null, npsn);
  const [state, formAction, isPending] = useActionState(boundAction, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <EnumSelect
        name="statusProduct"
        label="Tahap Funnel"
        labelMap={STATUS_PRODUCT_LABEL}
        defaultValue={currentStatusProduct}
      />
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
          defaultValue={
            currentFuDate
              ? currentFuDate.toISOString().slice(0, 10)
              : new Date().toISOString().slice(0, 10)
          }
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
        <p className="text-sm text-emerald-600">Follow up berhasil dicatat.</p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Menyimpan..." : "Simpan Update"}
      </Button>
    </form>
  );
}
