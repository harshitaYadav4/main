import { request } from "./apiService";

/**
 * Register a new user in the FastAPI backend and store JWT.
 */
export async function registerUser({ email, password, name, company }) {
  const token = await request("/auth/register", {
    method: "POST",
    body: { email, password, name, company },
  });

  if (typeof window !== "undefined") {
    localStorage.setItem("token", token.access_token);
  }
  return token;
}

/**
 * Login with email/password and store JWT in localStorage.
 */
export async function loginUser({ email, password }) {
  const token = await request("/auth/login-json", {
    method: "POST",
    body: { email, password },
  });

  if (typeof window !== "undefined") {
    localStorage.setItem("token", token.access_token);
  }
  return token;
}

/**
 * Get the authenticated user's profile.
 */
export async function getProfile() {
  return request("/auth/user/profile", { method: "GET" });
}

/**
 * Update user profile (name, company, password).
 */
export async function updateProfile(data) {
  return request("/auth/user/profile", {
    method: "PUT",
    body: data,
  });
}