'use client';

import { usePathname } from "next/navigation";

function getTitle(pathname) {
  if (!pathname) return "Admin";
  if (pathname === "/admin" || pathname === "/admin/") return "Dashboard";
  if (pathname.startsWith("/admin/models")) return "Scooter Models";
  if (pathname.startsWith("/admin/service-bookings")) return "Service Bookings";
  if (pathname.startsWith("/admin/sub-dealers")) return "Sub Dealer Leads";
  if (pathname.startsWith("/admin/login")) return "Login";
  return "Admin";
}

export function AdminHeader() {
  const pathname = usePathname();
  const title = getTitle(pathname);

  return (
    <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 text-sm">
      <h1 className="font-semibold text-gray-900 tracking-tight">{title}</h1>
    </header>
  );
}

