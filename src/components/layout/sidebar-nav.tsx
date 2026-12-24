"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GitBranch,
  School,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pipeline", label: "Pipeline", icon: GitBranch },
  { href: "/sekolah", label: "Sekolah", icon: School },
  { href: "/performa", label: "Performa & Insight", icon: TrendingUp },
];

export function SidebarNav({ isManagement }: { isManagement: boolean }) {
  const pathname = usePathname();
  const items = isManagement
    ? [...MENU_ITEMS, { href: "/akun", label: "Daftar Akun", icon: Users }]
    : MENU_ITEMS;

  return (
    <nav className="flex flex-col gap-1 px-3">
      <p className="px-3 pb-2 pt-1 text-xs font-medium uppercase text-muted-foreground">
        Menu Utama
      </p>
      {items.map((item) => {
        const isActive = pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-muted"
            )}
          >
            <Icon className="size-4" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
