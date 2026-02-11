'use client';

import React, { useState } from "react";
import Link from "next/link";
import { AdminTable } from "../../../components/admin/AdminTable";

// Template-only static data; replace with real API data later.
const initialModels = [
  {
    id: "1",
    name: "Model X1",
    slug: "model-x1",
    price: 95000,
    stock: 12,
    featured: true,
  },
  {
    id: "2",
    name: "Model S2",
    slug: "model-s2",
    price: 85000,
    stock: 4,
    featured: false,
  },
];

export default function ModelsListPage() {
  const [models] = useState(initialModels);

  const columns = [
    { key: "name", header: "Name" },
    { key: "slug", header: "Slug" },
    {
      key: "price",
      header: "Price",
      render: (row) => `₹${row.price.toLocaleString("en-IN")}`,
    },
    { key: "stock", header: "Stock" },
    {
      key: "featured",
      header: "Featured",
      render: (row) => (row.featured ? "Yes" : "No"),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
          Scooter Models
        </h2>
        <Link
          href="/admin/models/new"
          className="admin-button px-3 py-2 border border-gray-900 bg-gray-900 text-white text-xs"
        >
          Add Model
        </Link>
      </div>
      <AdminTable
        columns={columns}
        data={models}
        getRowId={(row) => row.id}
        renderActions={(row) => (
          <div className="flex justify-end gap-2">
            <Link
              href={`/admin/models/${row.id}`}
              className="px-2 py-1 border border-gray-300 text-xs text-gray-800 admin-button"
            >
              Edit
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

