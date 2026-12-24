"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { UpdateStatusDialog } from "@/components/pipeline/update-status-dialog";

export type KanbanCardData = {
  npsn: string;
  schoolName: string;
  picName: string;
  daysInStage: number;
  dotColor: string;
  statusProduct?: string;
  fuDate?: Date;
  canEdit: boolean;
};

const VISIBLE_COUNT = 3;

export function KanbanColumn({ items }: { items: KanbanCardData[] }) {
  const [expanded, setExpanded] = useState(false);

  if (items.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
        Tidak ada sekolah
      </p>
    );
  }

  const visible = expanded ? items : items.slice(0, VISIBLE_COUNT);
  const remaining = items.length - VISIBLE_COUNT;

  return (
    <div className="flex flex-col gap-2">
      {visible.map((item) => (
        <div key={item.npsn} className="rounded-md border border-border bg-card p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium text-foreground">{item.schoolName}</p>
            <span className={cn("mt-1 size-2 shrink-0 rounded-full", item.dotColor)} />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">AM: {item.picName}</p>
          <p className="text-xs text-muted-foreground">NPSN : {item.npsn}</p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3" />
            {item.daysInStage} hari sejak follow up terakhir
          </p>

          {item.canEdit && (
            <UpdateStatusDialog
              npsn={item.npsn}
              schoolName={item.schoolName}
              currentStatusProduct={item.statusProduct}
              currentFuDate={item.fuDate}
            />
          )}
          <Link
            href={`/sekolah/${item.npsn}`}
            className="mt-1 block text-center text-xs text-muted-foreground hover:text-foreground hover:underline"
          >
            Lihat Detail
          </Link>
        </div>
      ))}

      {!expanded && remaining > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="text-center text-xs text-muted-foreground hover:text-foreground hover:underline"
        >
          +{remaining} sekolah lainnya
        </button>
      )}

      {expanded && items.length > VISIBLE_COUNT && (
        <button
          type="button"
          onClick={() => setExpanded(false)}
          className="text-center text-xs text-muted-foreground hover:text-foreground hover:underline"
        >
          Tampilkan lebih sedikit
        </button>
      )}
    </div>
  );
}
