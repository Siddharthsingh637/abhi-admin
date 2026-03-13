'use client';

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AdminFormInput } from "../../../../components/admin/AdminFormInput";
import { fetchModels, updateModel } from "../../../../components/admin/api";

export default function EditModelPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    priceRange: "",
    trueRange: "",
    speed: "",
    stock: "",
    imageUrl: "",
    colorsAvailable: "",
    isFeatured: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!id) {
      setError("Missing model id in route.");
      setLoaded(false);
      setLoading(false);
      return;
    }
    let mounted = true;
    setLoading(true);
    fetchModels()
      .then((data) => {
        if (!mounted) return;
        const list = Array.isArray(data) ? data : [];
        const match = list.find((item) => String(item.id) === String(id));
        if (!match) {
          setError("Model not found.");
          setLoaded(false);
          return;
        }
        setForm({
          name: match.name || "",
          slug: match.slug || "",
          description: match.description || "",
          priceRange: match.priceRange || "",
          trueRange: match.trueRange || "",
          speed: match.speed || "",
          stock: match.stock ?? "",
          imageUrl: match.imageUrl || "",
          colorsAvailable: Array.isArray(match.colorsAvailable)
            ? match.colorsAvailable.join(", ")
            : "",
          isFeatured: Boolean(match.isFeatured),
        });
        setError("");
        setLoaded(true);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || "Failed to load model.");
        setLoaded(false);
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setFieldErrors({});

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.slug.trim()) nextErrors.slug = "Slug is required.";
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      description: form.description?.trim() || undefined,
      imageUrl: form.imageUrl?.trim() || undefined,
      stock: Number.isNaN(Number(form.stock)) ? 0 : Number(form.stock),
      priceRange: form.priceRange?.trim() || undefined,
      trueRange: form.trueRange?.trim() || undefined,
      speed: form.speed?.trim() || undefined,
      colorsAvailable: form.colorsAvailable
        ? form.colorsAvailable
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean)
        : [],
      isFeatured: Boolean(form.isFeatured),
    };

    setSaving(true);
    try {
      await updateModel(id, payload);
      router.push("/admin/models");
    } catch (err) {
      setError(err?.message || "Failed to update model.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-semibold text-gray-900 tracking-tight">
        Edit Scooter Model
      </h2>
      {loading ? (
        <p className="text-sm text-gray-600">Loading model...</p>
      ) : !loaded ? (
        <div className="space-y-2">
          <p className="text-sm text-gray-600">Unable to load this model.</p>
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
        <AdminFormInput
          label="Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={fieldErrors.name}
        />
        <AdminFormInput
          label="Slug"
          name="slug"
          value={form.slug}
          onChange={handleChange}
          error={fieldErrors.slug}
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
            label="Price Range"
            name="priceRange"
            value={form.priceRange}
            onChange={handleChange}
          />
          <AdminFormInput
            label="True Range"
            name="trueRange"
            value={form.trueRange}
            onChange={handleChange}
          />
          <AdminFormInput
            label="Stock"
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
          />
          <AdminFormInput
            label="Top Speed"
            name="speed"
            value={form.speed}
            onChange={handleChange}
          />
        </div>
        <AdminFormInput
          label="Colors Available (comma separated)"
          name="colorsAvailable"
          value={form.colorsAvailable}
          onChange={handleChange}
        />
        <AdminFormInput
          label="Image URL"
          name="imageUrl"
          type="url"
          value={form.imageUrl}
          onChange={handleChange}
        />
        <AdminFormInput
          label="Featured"
          name="isFeatured"
          type="checkbox"
          checked={form.isFeatured}
          onChange={handleChange}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="admin-button px-4 py-2 border border-gray-900 bg-gray-900 text-white text-sm disabled:bg-gray-500 disabled:border-gray-500"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
        </form>
      )}
    </div>
  );
}
