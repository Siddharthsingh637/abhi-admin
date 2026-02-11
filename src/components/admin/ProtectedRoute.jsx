'use client';

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

export function ProtectedRoute({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    // Allow login route without token (layout already excludes it, but keep as safeguard)
    if (pathname === "/admin/login") {
      setAuthorized(true);
      setChecking(false);
      return;
    }

    if (typeof window === "undefined") {
      return;
    }

    const token = window.localStorage.getItem("adminToken");
    if (!token) {
      router.replace("/admin/login");
      setAuthorized(false);
    } else {
      setAuthorized(true);
    }
    setChecking(false);
  }, [pathname, router]);

  if (checking) {
    return (
      <div className="admin-shell flex items-center justify-center">
        <p className="text-sm text-gray-700">Checking access...</p>
      </div>
    );
  }

  if (!authorized) {
    return null;
  }

  return <>{children}</>;
}

export default ProtectedRoute;
