"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ListFilter } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";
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

export function DashboardFilter({ pics }: { pics: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const regional = searchParams.get("regional") ?? "all";
  const witel = searchParams.get("witel") ?? "all";
  const pic = searchParams.get("pic") ?? "all";
  const from = parseDateParam(searchParams.get("from"));
  const to = parseDateParam(searchParams.get("to"));
  const dateRange: DateRange | undefined = from ? { from, to } : undefined;

  const activeCount = [
    regional !== "all",
    witel !== "all",
    pic !== "all",
    Boolean(from),
  ].filter(Boolean).length;

  function apply(next: {
    regional?: string | null;
    witel?: string | null;
    pic?: string | null;
    range?: DateRange;
  }) {
    if (next.regional === null || next.witel === null || next.pic === null) return;
    const params = new URLSearchParams(searchParams.toString());

    if (next.regional !== undefined) {
      if (next.regional === "all") params.delete("regional");
      else params.set("regional", next.regional);
    }
    if (next.witel !== undefined) {
      if (next.witel === "all") params.delete("witel");
      else params.set("witel", next.witel);
    }
    if (next.pic !== undefined) {
      if (next.pic === "all") params.delete("pic");
      else params.set("pic", next.pic);
    }
    if (next.range !== undefined) {
      if (next.range.from) params.set("from", formatDateParam(next.range.from));
      else params.delete("from");
      if (next.range.to) params.set("to", formatDateParam(next.range.to));
      else params.delete("to");
    }

    router.push(`/dashboard?${params.toString()}`);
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
            <Label>Regional</Label>
            <Select value={regional} onValueChange={(v) => apply({ regional: v })}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Semua Regional" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Regional</SelectItem>
                {Object.entries(REGIONAL_LABEL).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Witel</Label>
            <Select value={witel} onValueChange={(v) => apply({ witel: v })}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Semua Witel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Witel</SelectItem>
                {Object.entries(WITEL_LABEL).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>AM</Label>
            <Select value={pic} onValueChange={(v) => apply({ pic: v })}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Semua AM" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua AM</SelectItem>
                {pics.map((name) => (
                  <SelectItem key={name} value={name}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label>Rentang Tanggal</Label>
            <p className="text-xs text-muted-foreground">
              Berdasarkan tanggal follow up
              {" · "}
              {from && to
                ? `${formatDateLabel(from)} – ${formatDateLabel(to)}`
                : from
                ? `${formatDateLabel(from)} – ...`
                : "Semua waktu"}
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
                router.push("/dashboard");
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
