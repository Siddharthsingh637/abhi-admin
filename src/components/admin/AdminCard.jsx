import React from "react";

export function AdminCard({ title, value, description }) {
  return (
    <section className="admin-card border border-gray-200 bg-white px-4 py-3 text-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-1">
        {title}
      </div>
      <div className="text-2xl font-semibold text-gray-900 mb-1">{value}</div>
      {description && (
        <p className="text-xs text-gray-600 leading-snug">{description}</p>
      )}
    </section>
  );
}

