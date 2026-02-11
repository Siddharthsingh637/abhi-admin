'use client';

import React from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "../../components/admin/AdminSidebar";
import { AdminHeader } from "../../components/admin/AdminHeader";
import { ProtectedRoute } from "../../components/admin/ProtectedRoute.jsx";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    // Simple centered layout for login page without sidebar/header
    return (
      <div className="admin-shell flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md border border-gray-200 bg-white px-6 py-6 text-sm">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell flex">
      <AdminSidebar />
      <div className="flex flex-1 flex-col min-h-screen">
        <AdminHeader />
        <main className="flex-1 px-4 py-4 md:px-6 md:py-6">
          <ProtectedRoute>{children}</ProtectedRoute>
        </main>
      </div>
    </div>
  );
}

