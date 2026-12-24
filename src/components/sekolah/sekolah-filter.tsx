"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { Search, ListFilter } from "lucide-react";
import { REGIONAL_LABEL, WITEL_LABEL, STATUS_AKTIVASI_LABEL } from "@/lib/enum-labels";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function SekolahFilter({ pics }: { pics: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(searchParams.get("q") ?? "");
  const [open, setOpen] = useState(false);

  const status = searchParams.get("status") ?? "all";
  const regional = searchParams.get("regional") ?? "all";
  const witel = searchParams.get("witel") ?? "all";
  const pic = searchParams.get("pic") ?? "all";

  function updateParams(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value || value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }
    params.delete("page");
    startTransition(() => {
      router.push(`/sekolah?${params.toString()}`);
    });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateParams({ q: search || null });
  }

  const activeCount = [status !== "all", regional !== "all", witel !== "all", pic !== "all"].filter(
    Boolean
  ).length;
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
        <PopoverContent className="w-72 p-4" align="end">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Status</Label>
              <Select value={status} onValueChange={(v) => updateParams({ status: v })}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Semua Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Status</SelectItem>
                  {Object.entries(STATUS_AKTIVASI_LABEL).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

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

            {hasFilter && (
              <Button
                variant="ghost"
                size="sm"
                disabled={isPending}
                onClick={() => {
                  setSearch("");
                  router.push("/sekolah");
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
