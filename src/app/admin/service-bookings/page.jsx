'use client';

import React, { useState } from "react";
import { AdminTable } from "../../../components/admin/AdminTable";

// Template-only static data; replace with GET /api/admin/service-bookings.
const initialBookings = [
  {
    id: "1",
    customerName: "John Doe",
    scooterModel: "Model X1",
    date: "2026-02-10",
    status: "Pending",
  },
  {
    id: "2",
    customerName: "Jane Smith",
    scooterModel: "Model S2",
    date: "2026-02-09",
    status: "Completed",
  },
];

export default function ServiceBookingsPage() {
  const [bookings] = useState(initialBookings);

  const columns = [
    { key: "customerName", header: "Customer" },
    { key: "scooterModel", header: "Scooter Model" },
    { key: "date", header: "Date" },
    { key: "status", header: "Status" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Service Bookings
      </h2>
      <AdminTable
        columns={columns}
        data={bookings}
        getRowId={(row) => row.id}
        // Read-only: no actions column
      />
    </div>
  );
}

