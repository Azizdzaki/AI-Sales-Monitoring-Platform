"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ListFilter } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const RISK_OPTIONS = [
  { value: "TINGGI", label: "Tinggi" },
  { value: "SEDANG", label: "Sedang" },
  { value: "RENDAH", label: "Rendah" },
];

function parseDateParam(value: string | null): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

function formatDateParam(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDateLabel(d: Date): string {
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export function PerformaFilter({ users }: { users: { id: string; name: string }[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const from = parseDateParam(searchParams.get("from"));
  const to = parseDateParam(searchParams.get("to"));
  const dateRange: DateRange | undefined = from ? { from, to } : undefined;
  const userId = searchParams.get("userId") ?? "all";
  const risk = searchParams.get("risk") ?? "all";

  const activeCount = [Boolean(from), userId !== "all", risk !== "all"].filter(Boolean).length;

  function apply(next: { range?: DateRange; userId?: string; risk?: string }) {
    const params = new URLSearchParams(searchParams.toString());

    if (next.range !== undefined) {
      if (next.range.from) params.set("from", formatDateParam(next.range.from));
      else params.delete("from");
      if (next.range.to) params.set("to", formatDateParam(next.range.to));
      else params.delete("to");
    }
    if (next.userId !== undefined) {
      if (next.userId === "all") params.delete("userId");
      else params.set("userId", next.userId);
    }
    if (next.risk !== undefined) {
      if (next.risk === "all") params.delete("risk");
      else params.set("risk", next.risk);
    }

    router.push(`/performa?${params.toString()}`);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button variant="outline" size="sm">
            <ListFilter className="size-4" />
            Filter
            {activeCount > 0 && (
              <Badge variant="secondary" className="ml-1 px-1.5 text-[10px]">
                {activeCount}
              </Badge>
            )}
          </Button>
        }
      />
      <PopoverContent className="w-80 p-4" align="end">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label>AM/Presales</Label>
            <Select value={userId} onValueChange={(v) => apply({ userId: v ?? "all" })}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Semua AM/Presales" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua AM/Presales</SelectItem>
                {users.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Risiko Churn</Label>
            <Select value={risk} onValueChange={(v) => apply({ risk: v ?? "all" })}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Semua Risiko" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Risiko</SelectItem>
                {RISK_OPTIONS.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Rentang Tanggal</Label>
            <p className="text-xs text-muted-foreground">
              Berdasarkan tanggal follow up / deal tercatat
              {" · "}
              {from && to
                ? `${formatDateLabel(from)} – ${formatDateLabel(to)}`
                : from
                ? `${formatDateLabel(from)} – ...`
                : "Bulan ini"}
            </p>
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={(range) => apply({ range: range ?? { from: undefined, to: undefined } })}
              numberOfMonths={1}
              className="w-full rounded-md border p-2"
            />
          </div>

          {activeCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                router.push("/performa");
                setOpen(false);
              }}
            >
              Reset Semua Filter
            </Button>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
