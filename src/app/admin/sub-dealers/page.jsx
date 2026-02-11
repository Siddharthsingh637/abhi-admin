'use client';

import React, { useState } from "react";
import Link from "next/link";
import { AdminTable } from "../../../components/admin/AdminTable";

// Template-only static data; replace with GET /api/admin/sub-dealers.
const initialLeads = [
  {
    id: "1",
    name: "Alpha Motors",
    email: "alpha@example.com",
    location: "Mumbai",
    status: "New",
  },
  {
    id: "2",
    name: "Beta Wheels",
    email: "beta@example.com",
    location: "Pune",
    status: "Processed",
  },
];

export default function SubDealersPage() {
  const [leads] = useState(initialLeads);

  const columns = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "location", header: "Location" },
    { key: "status", header: "Status" },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Sub Dealer Leads
      </h2>
      <AdminTable
        columns={columns}
        data={leads}
        getRowId={(row) => row.id}
        renderActions={(row) => (
          <div className="flex justify-end gap-2">
            <Link
              href={`/admin/sub-dealers/${row.id}`}
              className="px-2 py-1 border border-gray-300 text-xs text-gray-800 admin-button"
            >
              View
            </Link>
            <button
              type="button"
              className="px-2 py-1 border border-gray-300 text-xs text-red-700 admin-button"
              onClick={() => window.alert("Delete action (template only).")}
            >
              Delete
            </button>
          </div>
        )}
      />
    </div>
  );
}

