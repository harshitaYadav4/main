import { request } from "./apiService";

export async function getApiLogs(limit = 50) {
  const data = await request(`/admin/logs?limit=${limit}`, { method: "GET" });
  return data.logs || [];
}

export async function getAdminAnalytics() {
  return request("/admin/analytics", { method: "GET" });
}