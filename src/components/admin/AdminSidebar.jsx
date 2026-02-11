'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/models", label: "Scooter Models" },
  { href: "/admin/service-bookings", label: "Service Bookings" },
  { href: "/admin/sub-dealers", label: "Sub Dealer Leads" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("adminToken");
    }
    router.replace("/admin/login");
  };

  const sidebarContent = (
    <nav className="flex flex-col h-full border-r border-gray-200 bg-white text-sm">
      <div className="px-4 py-4 border-b border-gray-200">
        <span className="font-semibold tracking-tight text-gray-900">
          Admin Panel
        </span>
      </div>
      <div className="flex-1 px-3 py-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const isActive =
              pathname === link.href || pathname?.startsWith(link.href + "/");
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block px-3 py-2 border border-transparent ${
                    isActive
                      ? "bg-gray-100 border-gray-300 text-gray-900"
                      : "text-gray-700 hover:bg-gray-100 hover:border-gray-300"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="px-3 py-4 border-t border-gray-200">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full px-3 py-2 text-left text-gray-700 border border-gray-300 hover:bg-gray-100 admin-button"
        >
          Logout
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-60 md:shrink-0">
        {sidebarContent}
      </aside>

      {/* Mobile sidebar toggle + overlay */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="px-3 py-2 text-sm text-gray-700 border border-gray-300 bg-white admin-button"
        >
          Menu
        </button>
        {isOpen && (
          <div className="fixed inset-0 z-40 flex">
            <div className="w-64 h-full bg-white border-r border-gray-200">
              <div className="flex items-center justify-between px-3 py-3 border-b border-gray-200">
                <span className="text-sm font-semibold text-gray-900">
                  Admin Panel
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 text-xs text-gray-600 border border-gray-300 bg-white admin-button"
                >
                  Close
                </button>
              </div>
              {sidebarContent}
            </div>
            <div
              className="flex-1 bg-black/20"
              onClick={() => setIsOpen(false)}
            />
          </div>
        )}
      </div>
    </>
  );
}

