import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import type { School } from "@prisma/client";
import { REGIONAL_LABEL, WITEL_LABEL, JENJANG_LABEL } from "@/lib/enum-labels";

export function DetailHeader({ school }: { school: School }) {
  return (
    <div>
      <Link
        href="/sekolah"
        className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Kembali ke Daftar Sekolah
      </Link>
      <h1 className="text-2xl font-semibold text-foreground">{school.schoolName}</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        NPSN {school.npsn} · {school.jenjang ? JENJANG_LABEL[school.jenjang] : "Jenjang belum tercatat"}{" "}
        · {REGIONAL_LABEL[school.regional]} · {WITEL_LABEL[school.witel]}
      </p>
    </div>
  );
}
