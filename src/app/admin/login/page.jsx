'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminFormInput } from "../../../components/admin/AdminFormInput";
import { loginAdmin } from "../../../components/admin/api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setFieldErrors({});

    const nextErrors = {};
    if (!form.email?.trim()) nextErrors.email = "Email is required.";
    if (!form.password?.trim()) nextErrors.password = "Password is required.";
    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setLoading(true);

    try {
      const response = await loginAdmin({
        email: form.email.trim(),
        password: form.password,
      });
      if (typeof window !== "undefined" && response?.token) {
        window.localStorage.setItem("adminToken", response.token);
        if (response.admin?.email) {
          window.localStorage.setItem("adminEmail", response.admin.email);
        }
      }
      router.replace("/admin");
    } catch (e) {
      setError(e?.message || "Failed to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-base font-semibold text-gray-900 tracking-tight">
        Admin Login
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <AdminFormInput
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          error={fieldErrors.email}
        />
        <AdminFormInput
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          error={fieldErrors.password}
        />
        {error && (
          <p className="text-xs text-red-600 leading-snug">{error}</p>
        )}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={loading}
            className="admin-button px-4 py-2 border border-gray-900 bg-gray-900 text-white text-sm disabled:bg-gray-500 disabled:border-gray-500"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}
