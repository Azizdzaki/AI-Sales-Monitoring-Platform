import Link from "next/link";
import { Bell } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

function daysAgo(date: Date) {
  return Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
}

export async function NotificationPopover() {
  const STALE_DAYS = 14;
  const staleDate = new Date(Date.now() - STALE_DAYS * 24 * 60 * 60 * 1000);

  const [staleFollowUps, tunggu, kedaluwarsa] = await Promise.all([
    prisma.school.findMany({
      where: {
        AND: [
          { followUps: { some: {} } },
          { followUps: { none: { fuDate: { gte: staleDate } } } },
        ],
      },
      include: { followUps: { orderBy: { fuDate: "desc" }, take: 1 } },
      take: 5,
    }),
    prisma.activation.count({ where: { statusAktivasi: "TUNGGU_ORDER" } }),
    prisma.activation.count({ where: { statusAktivasi: "KEDALUWARSA" } }),
  ]);

  const totalNotif = staleFollowUps.length + (tunggu > 0 ? 1 : 0) + (kedaluwarsa > 0 ? 1 : 0);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="ghost" size="icon" aria-label="Notifikasi" className="relative">
            <Bell className="size-5" />
            {totalNotif > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                {totalNotif > 9 ? "9+" : totalNotif}
              </span>
            )}
          </Button>
        }
      />
      <PopoverContent className="w-80 p-0" align="end">
        <div className="border-b border-border px-4 py-3">
          <p className="text-sm font-semibold text-foreground">Notifikasi</p>
        </div>

        <div className="max-h-96 overflow-y-auto">
          {totalNotif === 0 && (
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              Tidak ada notifikasi baru.
            </p>
          )}

          {tunggu > 0 && (
            <Link
              href="/sekolah?status=TUNGGU_ORDER"
              className="block border-b border-border px-4 py-3 hover:bg-muted"
            >
              <p className="text-sm font-medium text-foreground">
                {tunggu} sekolah menunggu order
              </p>
              <p className="text-xs text-muted-foreground">
                Status aktivasi &quot;Tunggu Order&quot; perlu ditindaklanjuti
              </p>
            </Link>
          )}

          {kedaluwarsa > 0 && (
            <Link
              href="/sekolah?status=KEDALUWARSA"
              className="block border-b border-border px-4 py-3 hover:bg-muted"
            >
              <p className="text-sm font-medium text-foreground">
                {kedaluwarsa} aktivasi kedaluwarsa
              </p>
              <p className="text-xs text-muted-foreground">
                Sekolah dengan status aktivasi kedaluwarsa
              </p>
            </Link>
          )}

          {staleFollowUps.map((school) => {
            const lastFu = school.followUps[0];
            return (
              <Link
                key={school.npsn}
                href={`/sekolah/${school.npsn}`}
                className="block border-b border-border px-4 py-3 hover:bg-muted"
              >
                <p className="text-sm font-medium text-foreground">{school.schoolName}</p>
                <p className="text-xs text-muted-foreground">
                  Belum ada follow up selama {lastFu ? daysAgo(lastFu.fuDate) : "—"} hari
                </p>
              </Link>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
