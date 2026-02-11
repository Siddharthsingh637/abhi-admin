'use client';

import React from "react";
import { AdminCard } from "../../components/admin/AdminCard";

export default function AdminDashboardPage() {
  // Template-only values; replace with real data from APIs later.
  const summary = {
    totalScooters: 0,
    totalServiceBookings: 0,
    totalSubDealerLeads: 0,
    lowStockCount: 0,
  };

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AdminCard
          title="Total Scooters"
          value={summary.totalScooters}
          description="Total number of scooter models."
        />
        <AdminCard
          title="Total Service Bookings"
          value={summary.totalServiceBookings}
          description="All service booking requests."
        />
        <AdminCard
          title="Total Sub-Dealer Leads"
          value={summary.totalSubDealerLeads}
          description="Leads submitted by potential sub-dealers."
        />
        <AdminCard
          title="Low Stock Count"
          value={summary.lowStockCount}
          description="Models with stock below threshold."
        />
      </section>
    </div>
  );
}

