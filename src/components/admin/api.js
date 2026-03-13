const RAW_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || process.env.API_BASE_URL || "";
const BASE_URL = RAW_BASE_URL.replace(/\/$/, "");
const API_PREFIX = "/api";

async function parseJsonSafe(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function normalizePath(path) {
  if (!path) return API_PREFIX;
  if (path.startsWith(API_PREFIX)) return path;
  if (path.startsWith("/")) return `${API_PREFIX}${path}`;
  return `${API_PREFIX}/${path}`;
}

export function logoutAdmin() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem("adminToken");
  window.localStorage.removeItem("adminEmail");
  if (window.location.pathname !== "/admin/login") {
    window.location.href = "/admin/login";
  }
}

export async function apiRequest(path, options = {}) {
  const url = `${BASE_URL}${normalizePath(path)}`;

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (!options.skipAuth && typeof window !== "undefined") {
    const token = window.localStorage.getItem("adminToken");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    if (response.status === 401) {
      logoutAdmin();
    }
    const errorBody = await parseJsonSafe(response);
    const message =
      errorBody && errorBody.message
        ? errorBody.message
        : `API request failed with status ${response.status}`;
    throw new Error(message);
  }

  return await parseJsonSafe(response);
}

export function loginAdmin(payload) {
  return apiRequest("/admin/login", {
    method: "POST",
    skipAuth: true,
    body: JSON.stringify(payload),
  });
}

export function fetchModels() {
  return apiRequest("/models", { method: "GET", skipAuth: true });
}

export function createModel(payload) {
  return apiRequest("/models", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updateModel(id, payload) {
  return apiRequest(`/models/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

export function deleteModel(id) {
  return apiRequest(`/models/${id}`, { method: "DELETE" });
}

export function fetchServiceBookings() {
  return apiRequest("/service-booking", { method: "GET" });
}

export function deleteServiceBooking(id) {
  return apiRequest(`/service-booking/${id}`, { method: "DELETE" });
}

export function fetchSubDealerLeads() {
  return apiRequest("/sub-dealer", { method: "GET" });
}

export function deleteSubDealerLead(id) {
  return apiRequest(`/sub-dealer/${id}`, { method: "DELETE" });
}

export { BASE_URL };
