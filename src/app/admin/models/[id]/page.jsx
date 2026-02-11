'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminFormInput } from "../../../../components/admin/AdminFormInput";

export default function EditModelPage({ params }) {
  const router = useRouter();
  const { id } = params;

  // Template-only: prefill with placeholder data.
  const [form, setForm] = useState({
    name: "Model " + id,
    slug: "model-" + id,
    description: "",
    price: "90000",
    stock: "10",
    imageUrl: "",
    featured: false,
  });

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Template-only: no API call. Replace with PUT /api/admin/models/:id.
    window.alert("Model updated (template only).");
    router.push("/admin/models");
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Edit Scooter Model
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <AdminFormInput
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <AdminFormInput
          label="Slug"
          name="slug"
          value={form.slug}
          onChange={handleChange}
        />
        <AdminFormInput
          label="Description"
          name="description"
          type="textarea"
          value={form.description}
          onChange={handleChange}
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <AdminFormInput
            label="Price"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
          />
          <AdminFormInput
            label="Stock"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
          />
        </div>
        <AdminFormInput
          label="Image URL"
          name="imageUrl"
          type="url"
          value={form.imageUrl}
          onChange={handleChange}
        />
        <AdminFormInput
          label="Featured"
          name="featured"
          type="checkbox"
          checked={form.featured}
          onChange={handleChange}
        />
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="admin-button px-4 py-2 border border-gray-900 bg-gray-900 text-white text-sm"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

