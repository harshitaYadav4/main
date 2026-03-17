import { request } from "./apiService";

/** Generate a new API key */
export async function generateApiKey() {
  return request("/apikeys/generate", { method: "POST" });
}

/** List all API keys for the current user */
export async function listApiKeys() {
  const data = await request("/apikeys/list", { method: "GET" });
  return data.keys || [];
}

/** Revoke an API key */
export async function revokeApiKey(key) {
  return request(`/apikeys/${encodeURIComponent(key)}`, {
    method: "DELETE",
  });
}