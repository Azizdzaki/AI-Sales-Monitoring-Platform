"use client";

import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function SchoolCombobox({
  schools,
  value,
  onChange,
}: {
  schools: { npsn: string; schoolName: string }[];
  value: string;
  onChange: (npsn: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = schools.find((s) => s.npsn === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between font-normal"
          >
            {selected ? `${selected.schoolName} (${selected.npsn})` : "Pilih sekolah..."}
            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        }
      />
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Cari nama sekolah atau NPSN..." />
          <CommandList>
            <CommandEmpty>Sekolah tidak ditemukan.</CommandEmpty>
            <CommandGroup>
              {schools.map((school) => (
                <CommandItem
                  key={school.npsn}
                  value={`${school.schoolName} ${school.npsn}`}
                  onSelect={() => {
                    onChange(school.npsn);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 size-4",
                      value === school.npsn ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {school.schoolName} ({school.npsn})
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
