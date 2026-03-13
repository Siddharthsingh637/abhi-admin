'use client';

import React, { useEffect, useState } from "react";
import { AdminCard } from "../../components/admin/AdminCard";
import {
  fetchModels,
  fetchServiceBookings,
  fetchSubDealerLeads,
} from "../../components/admin/api";

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState({
    totalScooters: 0,
    totalServiceBookings: 0,
    totalSubDealerLeads: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    Promise.all([fetchModels(), fetchServiceBookings(), fetchSubDealerLeads()])
      .then(([models, bookings, leads]) => {
        if (!mounted) return;
        setSummary({
          totalScooters: Array.isArray(models) ? models.length : 0,
          totalServiceBookings: Array.isArray(bookings) ? bookings.length : 0,
          totalSubDealerLeads: Array.isArray(leads) ? leads.length : 0,
        });
        setError("");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load dashboard summary.");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="space-y-6">
      {error && <p className="text-xs text-red-600">{error}</p>}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AdminCard
          title="Total Scooters"
          value={loading ? "..." : summary.totalScooters}
          description="Total number of scooter models."
        />
        <AdminCard
          title="Total Service Bookings"
          value={loading ? "..." : summary.totalServiceBookings}
          description="All service booking requests."
        />
        <AdminCard
          title="Total Sub-Dealer Leads"
          value={loading ? "..." : summary.totalSubDealerLeads}
          description="Leads submitted by potential sub-dealers."
        />
      </section>
    </div>
  );
}
