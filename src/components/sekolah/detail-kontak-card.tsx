import { Phone, User, UserRound } from "lucide-react";
import type { FollowUp, Activation } from "@prisma/client";
import { EditKontakDialog } from "@/components/sekolah/edit-kontak-dialog";

export function DetailKontakCard({
  npsn,
  latestFollowUp,
  latestActivation,
  canEdit,
}: {
  npsn: string;
  latestFollowUp: FollowUp | null;
  latestActivation: Activation | null;
  canEdit: boolean;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Kontak</h2>
          <p className="mb-2 text-xs text-muted-foreground">Berdasarkan follow-up terakhir</p>
        </div>
        {canEdit && latestFollowUp && (
          <EditKontakDialog
            npsn={npsn}
            currentCustomerName={latestFollowUp.customerName}
            currentCustomerPhone={latestFollowUp.customerPhone}
            currentPicName={latestFollowUp.picName}
            currentJumlahSiswa={latestActivation?.jumlahSiswa}
            currentJumlahOrangTua={latestActivation?.jumlahOrangTua}
            currentJumlahGuru={latestActivation?.jumlahGuru}
          />
        )}
      </div>

      {!latestFollowUp ? (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Belum ada data kontak untuk sekolah ini.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <User className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Nama Pelanggan</p>
              <p className="text-sm font-medium text-foreground">
                {latestFollowUp.customerName || "—"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Telepon</p>
              <p className="text-sm font-medium text-foreground">
                {latestFollowUp.customerPhone || "—"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <UserRound className="size-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">AM</p>
              <p className="text-sm font-medium text-foreground">{latestFollowUp.picName}</p>
            </div>
          </div>
        </div>
      )}

      {latestActivation && (
        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
          <div>
            <p className="text-lg font-semibold text-foreground">{latestActivation.jumlahSiswa}</p>
            <p className="text-[10px] text-muted-foreground">Siswa</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">{latestActivation.jumlahOrangTua}</p>
            <p className="text-[10px] text-muted-foreground">Orang Tua</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">{latestActivation.jumlahGuru}</p>
            <p className="text-[10px] text-muted-foreground">Guru</p>
          </div>
        </div>
      )}
    </div>
  );
}
