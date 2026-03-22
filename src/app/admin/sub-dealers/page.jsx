'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AdminTable } from "../../../components/admin/AdminTable";
import {
  deleteSubDealerLead,
  fetchSubDealerLeads,
} from "../../../components/admin/api";
import { useIsClient } from "../../../components/admin/useIsClient";

export default function SubDealersPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const isClient = useIsClient();

  const formatDate = (value) => {
    if (!value) return "-";
    if (!isClient) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchSubDealerLeads()
      .then((data) => {
        if (!mounted) return;
        setLeads(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load sub-dealer leads.");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const columns = [
    { key: "name", header: "Name" },
    { key: "email", header: "Email" },
    { key: "phone", header: "Phone" },
    {
      key: "city",
      header: "City",
      render: (row) => row.city || "-",
    },
    {
      key: "isProcessed",
      header: "Status",
      render: (row) => (row.isProcessed ? "Processed" : "New"),
    },
    {
      key: "createdAt",
      header: "Created",
      render: (row) => formatDate(row.createdAt),
    },
  ];

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this lead?");
    if (!confirmed) return;
    setDeletingId(id);
    const prev = leads;
    setLeads((items) => items.filter((item) => item.id !== id));
    try {
      await deleteSubDealerLead(id);
    } catch (err) {
      setLeads(prev);
      setError(err?.message || "Failed to delete lead.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Sub Dealer Leads
      </h2>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <AdminTable
        columns={columns}
        data={leads}
        loading={loading}
        emptyMessage="No sub-dealer leads found."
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
              onClick={() => handleDelete(row.id)}
              disabled={deletingId === row.id}
            >
              {deletingId === row.id ? "Deleting..." : "Delete"}
            </button>
          </div>
        )}
      />
    </div>
  );
}
