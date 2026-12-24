"use client";

import { useActionState } from "react";
import { addOrder } from "@/app/(app)/sekolah/[npsn]/actions";
import {
  CHANNEL_LABEL,
  JENIS_PAKET_LABEL,
  CRM_ORDER_TYPE_LABEL,
  JENJANG_LABEL,
  STATUS_ORDER_LABEL,
} from "@/lib/enum-labels";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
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
  required = true,
  defaultValue,
}: {
  name: string;
  label: string;
  labelMap: Record<string, string>;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Select name={name} required={required} defaultValue={defaultValue}>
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

function formatDateInput(date?: Date | null) {
  if (!date) return undefined;
  return date.toISOString().slice(0, 10);
}

export function AddOrderForm({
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
  const boundAction = addOrder.bind(null, npsn);
  const [state, formAction, isPending] = useActionState(boundAction, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <EnumSelect
        name="statusOrder"
        label="Status Order"
        labelMap={STATUS_ORDER_LABEL}
        defaultValue={currentStatusOrder ? STATUS_ORDER_LABEL[currentStatusOrder] : undefined}
      />
      <EnumSelect name="channel" label="Channel" labelMap={CHANNEL_LABEL} />
      <EnumSelect name="jenisPaket" label="Jenis Paket" labelMap={JENIS_PAKET_LABEL} />
      <EnumSelect name="crmOrderType" label="Tipe Order" labelMap={CRM_ORDER_TYPE_LABEL} />

      {!currentJenjang && (
        <EnumSelect name="jenjang" label="Jenjang" labelMap={JENJANG_LABEL} />
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="noOrder">No Order</Label>
        <Input id="noOrder" name="noOrder" defaultValue={currentNoOrder} required />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="orderDate">Tanggal Order</Label>
        <Input
          id="orderDate"
          name="orderDate"
          type="date"
          defaultValue={formatDateInput(currentOrderDate) ?? new Date().toISOString().slice(0, 10)}
          required
        />
      </div>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && (
        <p className="text-sm text-emerald-600">Order baru berhasil dicatat.</p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Menyimpan..." : "Simpan Order"}
      </Button>
    </form>
  );
}
