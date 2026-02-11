'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";

// Template-only placeholder; replace with GET /api/admin/sub-dealers/:id.
function getPlaceholderLead(id) {
  return {
    id,
    name: "Sub Dealer " + id,
    email: "dealer" + id + "@example.com",
    phone: "+91-9876543210",
    location: "City " + id,
    status: "New",
    notes: "",
  };
}

export default function SubDealerDetailPage({ params }) {
  const router = useRouter();
  const { id } = React.use(params);
  const [lead, setLead] = useState(getPlaceholderLead(id));

  const handleMarkProcessed = () => {
    // Template-only: no API call. Replace with PATCH /api/admin/sub-dealers/:id/process.
    setLead((prev) => ({ ...prev, status: "Processed" }));
    window.alert("Marked as processed (template only).");
  };

  const handleDelete = () => {
    // Template-only: no API call. Replace with DELETE /api/admin/sub-dealers/:id.
    const confirmed = window.confirm("Delete this lead? (template only)");
    if (confirmed) {
      window.alert("Lead deleted (template only).");
      router.push("/admin/sub-dealers");
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Sub Dealer Lead Details
      </h2>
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
          <span className="text-gray-500">Location</span>
          <span className="text-gray-900">{lead.location}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Status</span>
          <span className="text-gray-900">{lead.status}</span>
        </div>
      </section>
      <div className="flex gap-2">
        <button
          type="button"
          className="admin-button px-3 py-2 border border-gray-900 bg-gray-900 text-white text-sm"
          onClick={handleMarkProcessed}
        >
          Mark Processed
        </button>
        <button
          type="button"
          className="admin-button px-3 py-2 border border-gray-300 text-sm text-red-700"
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

