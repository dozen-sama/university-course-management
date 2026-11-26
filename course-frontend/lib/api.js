// backend (UniversityAPI) ruu huselt ilgeeh tuslah function-uud
// token-iig localStorage-d hadgalna (surgaltiin huvilbar). HttpOnly cookie iluu ayulgui,
// uchir n javascript tuuniig unshij chadahgui tul XSS haldlagaar token hulgailagdahgui

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

const TOKEN_KEY = "token";

export function getToken() {
  // server component-d window baihgui, localStorage zuvhun browser-t bii
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// fetch-iig oroosan function:
//  - token baival "Authorization: Bearer <token>" header nemne
//  - body-g json bolgono
//  - aldaatai hariu (4xx, 5xx) irvel backend-iin message-tei Error shidne
export async function apiFetch(path, { method = "GET", body } = {}) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (res.status === 204) return null; // DELETE amjilttai, hariu hooson
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(data?.message || `HTTP ${res.status}`);
    error.status = res.status; // 401, 403 geh met-iig duudsan gazar n ylgaj bolno
    throw error;
  }
  return data;
}

// nevtreed token-iig hadgalna. butsaah utga: { token, user: { id, username, role } }
export async function login(username, password) {
  const data = await apiFetch("/auth/login", { method: "POST", body: { username, password } });
  saveToken(data.token);
  return data;
}
