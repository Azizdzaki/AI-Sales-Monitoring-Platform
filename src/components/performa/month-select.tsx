"use client";

import { useRouter, useSearchParams } from "next/navigation";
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

// monthParam/yearParam menentukan nama parameter URL yang diubah, supaya satu
// komponen bisa dipakai oleh beberapa bagian halaman (Performa Saya memakai
// myMonth/myYear, tabel Performa per Account Manager memakai perfMonth/perfYear).
// resetParams dihapus saat bulan berganti, misalnya nomor halaman tabel.
export function MonthSelect({
  month,
  year,
  monthParam = "myMonth",
  yearParam = "myYear",
  resetParams = [],
}: {
  month: number;
  year: number;
  monthParam?: string;
  yearParam?: string;
  resetParams?: string[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const value = `${year}-${month}`;

  function apply(next: string) {
    const [y, m] = next.split("-");
    const params = new URLSearchParams(searchParams.toString());
    params.set(monthParam, m);
    params.set(yearParam, y);
    for (const key of resetParams) params.delete(key);
    router.push(`/performa?${params.toString()}`);
  }

  const options = Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    return { value: `${year}-${m}`, label: `${MONTH_LABEL[i]} ${year}` };
  });

  return (
    <Select value={value} onValueChange={(v) => v && apply(v)}>
      <SelectTrigger size="sm" className="w-40">
        <SelectValue placeholder="Pilih Bulan" />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
