'use client';

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  deleteSubDealerLead,
  fetchSubDealerLeads,
} from "../../../../components/admin/api";

export default function SubDealerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchSubDealerLeads()
      .then((data) => {
        if (!mounted) return;
        const list = Array.isArray(data) ? data : [];
        const match = list.find((item) => String(item.id) === String(id));
        if (!match) {
          setError("Lead not found.");
          return;
        }
        setLead(match);
        setError("");
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load lead.");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleDelete = () => {
    const confirmed = window.confirm("Delete this lead?");
    if (confirmed) {
      setDeleting(true);
      deleteSubDealerLead(id)
        .then(() => router.push("/admin/sub-dealers"))
        .catch((err) => {
          setError(err?.message || "Failed to delete lead.");
        })
        .finally(() => setDeleting(false));
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Sub Dealer Lead Details
      </h2>
      {loading ? (
        <p className="text-sm text-gray-600">Loading lead...</p>
      ) : lead ? (
        <section className="admin-card border border-gray-200 bg-white px-4 py-4 text-sm max-w-xl space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">Name</span>
            <span className="text-gray-900">{lead.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Email</span>
            <span className="text-gray-900">{lead.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Phone</span>
            <span className="text-gray-900">{lead.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Company</span>
            <span className="text-gray-900">{lead.company || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">City</span>
            <span className="text-gray-900">{lead.city || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Experience</span>
            <span className="text-gray-900">{lead.experience || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Status</span>
            <span className="text-gray-900">
              {lead.isProcessed ? "Processed" : "New"}
            </span>
          </div>
          {lead.message && (
            <div className="pt-2">
              <span className="block text-xs text-gray-500 mb-1">Message</span>
              <p className="text-gray-800">{lead.message}</p>
            </div>
          )}
        </section>
      ) : (
        <p className="text-sm text-gray-600">Lead not found.</p>
      )}
      {error && <p className="text-xs text-red-600">{error}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          className="admin-button px-3 py-2 border border-gray-300 text-sm text-red-700"
          onClick={handleDelete}
          disabled={deleting || !lead}
        >
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}
