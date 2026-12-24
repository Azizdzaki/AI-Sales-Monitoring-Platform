"use client";

import { useState } from "react";
import { HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const FAQ = [
  {
    q: "Bagaimana cara menambah sekolah baru?",
    a: 'Buka halaman Sekolah, klik tombol "Tambah Sekolah" di pojok kanan atas, isi NPSN dan data sekolah. Sekolah baru otomatis masuk ke tahap "1. Inisiasi" di Pipeline dan langsung ditugaskan ke akun kamu.',
  },
  {
    q: "Bagaimana cara update status/tahap funnel sekolah?",
    a: 'Buka halaman Pipeline Monitor atau halaman Detail Sekolah, klik "Update Aktivitas Follow Up" untuk mengisi hasil follow up dan memindahkan sekolah ke tahap berikutnya.',
  },
  {
    q: "Kenapa saya tidak bisa mengedit sekolah tertentu?",
    a: 'Setiap sekolah hanya bisa diedit oleh AM/Presales yang ditugaskan padanya (biasanya yang membuat sekolah tersebut). Semua akun tetap bisa melihat seluruh sekolah, tapi tombol edit hanya muncul untuk sekolah yang menjadi tanggung jawab kamu. Akun Management bisa mengedit semua sekolah tanpa batasan.',
  },
  {
    q: "Apa itu modul Performa & Insight?",
    a: 'Berisi tiga bagian: Peringatan Churn (sekolah yang masa langganannya akan segera berakhir, dengan tombol Hubungi via WhatsApp), Performa per Account Manager (target vs pencapaian tiap AM/Presales), dan Performa Saya (progress target pribadi per bulan beserta grafiknya). Gunakan tombol "Tambah Target" untuk mengatur target Deal dan Follow Up bulanan — setiap orang bisa mengatur targetnya sendiri, dan Management bisa mengatur target siapa saja.',
  },
  {
    q: "Bagaimana risiko churn (Tinggi/Sedang/Rendah) ditentukan?",
    a: "Berdasarkan sisa hari sampai tanggal berakhir langganan sekolah: Tinggi jika sisa 7 hari atau kurang (termasuk yang sudah lewat), Sedang jika 8-30 hari, dan Rendah jika 31-60 hari.",
  },
  {
    q: "Apa bedanya Regional dan Witel?",
    a: "Regional adalah kelompok wilayah besar (REG-1 sampai REG-5, dan beberapa kode organisasi khusus). Witel adalah unit wilayah yang lebih spesifik di dalam satu Regional (misalnya Aceh, Sumut, Jakarta Inner, dst).",
  },
  {
    q: "Apa itu halaman Daftar Akun?",
    a: "Khusus akun Management, berisi daftar semua akun beserta role (Presales/AM/Management), Regional, dan Witel-nya. Management bisa menambah akun Presales atau AM lewat tombol Tambah Akun dan mengedit data akun siapa saja; AM/Presales hanya bisa mengedit nama dan nomor telepon miliknya sendiri lewat menu Profile.",
  },
];

export function HelpDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        variant="ghost"
        className="justify-start gap-3 px-3 text-muted-foreground"
        onClick={() => setOpen(true)}
      >
        <HelpCircle className="size-4" />
        Bantuan
      </Button>
      <DialogContent className="max-h-[80vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Bantuan</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {FAQ.map((item) => (
            <div key={item.q}>
              <p className="text-sm font-medium text-foreground">{item.q}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.a}</p>
            </div>
          ))}

          <div className="border-t border-border pt-4">
            <p className="text-sm font-medium text-foreground">Butuh bantuan lebih lanjut?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Hubungi tim IT Support Pijar Sekolah melalui email internal perusahaan.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
