// Backend (UniversityAPI) рүү хүсэлт илгээх туслах функцууд.
// Token-ийг localStorage-д хадгална (сургалтын хувилбар). HttpOnly cookie илүү аюулгүй,
// учир нь JavaScript түүнийг уншиж чадахгүй тул XSS халдлагаар token хулгайлагдахгүй.

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

const TOKEN_KEY = "token";

export function getToken() {
  // Server Component-д window байхгүй, localStorage зөвхөн браузерт бий
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// fetch-ийг ороосон функц:
//  - token байвал "Authorization: Bearer <token>" header нэмнэ
//  - body-г JSON болгоно
//  - алдаатай хариу (4xx, 5xx) ирвэл backend-ийн message-тэй Error шиднэ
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

  if (res.status === 204) return null; // DELETE амжилттай, хариу хоосон
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(data?.message || `HTTP ${res.status}`);
    error.status = res.status; // 401, 403 г.м.-ийг дуудсан газар нь ялгаж болно
    throw error;
  }
  return data;
}

// Нэвтрээд token-ийг хадгална. Буцаах утга: { token, user: { id, username, role } }
export async function login(username, password) {
  const data = await apiFetch("/auth/login", { method: "POST", body: { username, password } });
  saveToken(data.token);
  return data;
}
