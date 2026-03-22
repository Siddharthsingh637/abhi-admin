'use client';

import React, { useEffect, useState } from "react";
import { AdminTable } from "../../../components/admin/AdminTable";
import {
  deleteServiceBooking,
  fetchServiceBookings,
} from "../../../components/admin/api";
import { useIsClient } from "../../../components/admin/useIsClient";

export default function ServiceBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const isClient = useIsClient();

  const formatDate = (value) => {
    if (!value) return "-";
    if (!isClient) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchServiceBookings()
      .then((data) => {
        if (!mounted) return;
        setBookings(Array.isArray(data) ? data : []);
        setError("");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load service bookings.");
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
    { key: "name", header: "Customer" },
    { key: "phone", header: "Phone" },
    {
      key: "vehicleSlug",
      header: "Vehicle",
      render: (row) => row.vehicleSlug || "-",
    },
    {
      key: "serviceType",
      header: "Service Type",
      render: (row) => row.serviceType || "-",
    },
    {
      key: "preferredDate",
      header: "Preferred Date",
      render: (row) => formatDate(row.preferredDate),
    },
    {
      key: "createdAt",
      header: "Created",
      render: (row) => formatDate(row.createdAt),
    },
  ];

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Delete this booking?");
    if (!confirmed) return;
    setDeletingId(id);
    const prev = bookings;
    setBookings((items) => items.filter((item) => item.id !== id));
    try {
      await deleteServiceBooking(id);
    } catch (err) {
      setBookings(prev);
      setError(err?.message || "Failed to delete booking.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Service Bookings
      </h2>
      {error && <p className="text-xs text-red-600">{error}</p>}
      <AdminTable
        columns={columns}
        data={bookings}
        loading={loading}
        emptyMessage="No service bookings found."
        getRowId={(row) => row.id}
        renderActions={(row) => (
          <div className="flex justify-end">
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
