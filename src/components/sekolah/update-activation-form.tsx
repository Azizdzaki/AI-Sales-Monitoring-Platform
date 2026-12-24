"use client";

import { useActionState } from "react";
import { updateActivation } from "@/app/(app)/sekolah/[npsn]/actions";
import {
  TIPE_AKTIVASI_LABEL,
  STATUS_PEMBAYARAN_LABEL,
  STATUS_AKTIVASI_LABEL,
  STATUS_WFM_LABEL,
  STATUS_BIMTEK_LABEL,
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
  defaultValue,
}: {
  name: string;
  label: string;
  labelMap: Record<string, string>;
  defaultValue?: string;
}) {
  const defaultRawValue = defaultValue ? labelMap[defaultValue] : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Select name={name} defaultValue={defaultRawValue} required>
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

function formatDateInput(d?: Date | null): string | undefined {
  if (!d) return undefined;
  return new Date(d).toISOString().slice(0, 10);
}

const PERIODE_OPTIONS = Array.from({ length: 19 }, (_, i) => `${i + 1} Bulan`);

export function UpdateActivationForm({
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
  const boundAction = updateActivation.bind(null, npsn);
  const [state, formAction, isPending] = useActionState(boundAction, {
    error: null,
    success: false,
  });

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <EnumSelect
        name="tipeAktivasi"
        label="Tipe Aktivasi"
        labelMap={TIPE_AKTIVASI_LABEL}
        defaultValue={currentTipeAktivasi}
      />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="periode">Periode</Label>
        <Select name="periode" defaultValue={currentPeriode} required>
          <SelectTrigger id="periode" className="w-full">
            <SelectValue placeholder="Pilih Periode" />
          </SelectTrigger>
          <SelectContent>
            {PERIODE_OPTIONS.map((raw) => (
              <SelectItem key={raw} value={raw}>
                Paket {raw}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <EnumSelect
        name="statusPembayaran"
        label="Status Pembayaran"
        labelMap={STATUS_PEMBAYARAN_LABEL}
        defaultValue={currentStatusPembayaran}
      />
      <EnumSelect
        name="statusAktivasi"
        label="Status Aktivasi"
        labelMap={STATUS_AKTIVASI_LABEL}
        defaultValue={currentStatusAktivasi}
      />
      <EnumSelect
        name="statusWfm"
        label="Status WFM"
        labelMap={STATUS_WFM_LABEL}
        defaultValue={currentStatusWfm}
      />
      <EnumSelect
        name="statusBimtek"
        label="Status BIMTEK"
        labelMap={STATUS_BIMTEK_LABEL}
        defaultValue={currentStatusBimtek}
      />

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="tanggalBerakhir">Tanggal Berakhir</Label>
        <Input
          id="tanggalBerakhir"
          name="tanggalBerakhir"
          type="date"
          defaultValue={formatDateInput(currentTanggalBerakhir)}
        />
      </div>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}
      {state.success && (
        <p className="text-sm text-emerald-600">Status aktivasi berhasil diperbarui.</p>
      )}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Menyimpan..." : "Simpan Status Aktivasi"}
      </Button>
    </form>
  );
}
