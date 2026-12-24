"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, ListFilter } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { REGIONAL_LABEL, WITEL_LABEL } from "@/lib/enum-labels";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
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

export function PipelineFilter({ pics }: { pics: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [open, setOpen] = useState(false);

  const regional = searchParams.get("regional") ?? "all";
  const witel = searchParams.get("witel") ?? "all";
  const pic = searchParams.get("pic") ?? "all";
  const from = parseDateParam(searchParams.get("from"));
  const to = parseDateParam(searchParams.get("to"));
  const dateRange: DateRange | undefined = from ? { from, to } : undefined;

  function updateParams(next: Record<string, string | null | undefined>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    startTransition(() => {
      router.push(`/pipeline?${params.toString()}`);
    });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateParams({ q: search || null });
  }

  function handleDateSelect(range: DateRange | undefined) {
    updateParams({
      from: range?.from ? formatDateParam(range.from) : null,
      to: range?.to ? formatDateParam(range.to) : null,
    });
  }

  const activeCount = [
    regional !== "all",
    witel !== "all",
    pic !== "all",
    Boolean(from),
  ].filter(Boolean).length;
  const hasFilter = activeCount > 0 || Boolean(searchParams.get("q"));

  return (
    <div className="flex flex-wrap items-center gap-2">
      <form onSubmit={handleSearchSubmit} className="relative min-w-56 flex-1">
        <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama sekolah atau NPSN..."
          className="pl-8"
        />
      </form>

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
              <Select value={regional} onValueChange={(v) => updateParams({ regional: v })}>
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
              <Select value={witel} onValueChange={(v) => updateParams({ witel: v })}>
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
              <Select value={pic} onValueChange={(v) => updateParams({ pic: v })}>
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
                onSelect={handleDateSelect}
                numberOfMonths={1}
                className="w-full rounded-md border p-2"
              />
            </div>

            {hasFilter && (
              <Button
                variant="ghost"
                size="sm"
                disabled={isPending}
                onClick={() => {
                  setSearch("");
                  router.push("/pipeline");
                  setOpen(false);
                }}
              >
                Reset Semua Filter
              </Button>
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
