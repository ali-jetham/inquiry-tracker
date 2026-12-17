import { redirect } from "react-router";
import { api } from "./api";
import type {
  authApiAuthPostResponse,
  Body_auth_api_auth_post,
} from "./types/types.gen";

const ACCESS_TOKEN_KEY = "access_token";

export async function login(credentials: Body_auth_api_auth_post): Promise<void> {
  let response: Response;
  try {
    response = await api("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
  } catch (error) {
    if (error instanceof Response && error.status === 401) {
      throw new Error("Incorrect username or password.");
    }

    throw error;
  }

  const data: authApiAuthPostResponse = await response.json();
  sessionStorage.setItem(ACCESS_TOKEN_KEY, data.access_token);
}

export function logout(): void {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

export function isAuthenticated(): boolean {
  return Boolean(sessionStorage.getItem(ACCESS_TOKEN_KEY));
}

export function requireAdmin(): null {
  if (!isAuthenticated()) {
    throw redirect("/admin/login");
  }

  return null;
}

export function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  const token = sessionStorage.getItem(ACCESS_TOKEN_KEY);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  return api(input, { ...init, headers }).catch((error: unknown) => {
    if (error instanceof Response && error.status === 401) {
      logout();
    }

    throw error;
  });
}
