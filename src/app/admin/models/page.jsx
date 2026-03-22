'use client';

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AdminTable } from "../../../components/admin/AdminTable";
import { deleteModel, fetchModels } from "../../../components/admin/api";
import { useIsClient } from "../../../components/admin/useIsClient";

export default function ModelsListPage() {
  const [models, setModels] = useState([]);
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
    fetchModels()
      .then((data) => {
        if (!mounted) return;
        setModels(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load models.");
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
    { key: "slug", header: "Slug" },
    {
      key: "priceRange",
      header: "Price Range",
      render: (row) => row.priceRange || "-",
    },
    { key: "stock", header: "Stock" },
    {
      key: "isFeatured",
      header: "Featured",
      render: (row) => (row.isFeatured ? "Yes" : "No"),
    },
    {
      key: "salesCount",
      header: "Sales",
      render: (row) => (row.salesCount ?? 0),
    },
    {
      key: "createdAt",
      header: "Created",
      render: (row) => formatDate(row.createdAt),
    },
  ];

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this model?");
    if (!confirmed) return;
    setDeletingId(id);
    const prev = models;
    setModels((items) => items.filter((item) => item.id !== id));
    try {
      await deleteModel(id);
    } catch (err) {
      setModels(prev);
      setError(err?.message || "Failed to delete model.");
    } finally {
      setDeletingId(null);
    }
  };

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
      {error && <p className="text-xs text-red-600">{error}</p>}
      <AdminTable
        columns={columns}
        data={models}
        loading={loading}
        emptyMessage="No models found."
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
