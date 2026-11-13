"use client";
// useContext: нэвтэрсэн хэрэглэгчийн мэдээллийг бүх компонентод props дамжуулахгүйгээр хүргэнэ.
// Header, Dashboard, CourseActions гэх мэт хаана ч `const { user } = useUser()` гэж авна.

import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch, clearToken, getToken } from "@/lib/api";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // { username, role } эсвэл null
  const [loading, setLoading] = useState(true); // хэрэглэгчийг сэргээж дуусаагүй байна

  // Хуудас refresh хийхэд state арилдаг. localStorage-д token байвал /auth/me-ээс хэрэглэгчийг сэргээнэ.
  useEffect(() => {
    async function restoreUser() {
      if (getToken()) {
        try {
          const me = await apiFetch("/auth/me");
          setUser({ username: me.username, role: me.role });
        } catch {
          clearToken(); // token хүчингүй эсвэл хугацаа дууссан
        }
      }
      setLoading(false);
    }
    restoreUser();
  }, []);

  return <UserContext.Provider value={{ user, setUser, loading }}>{children}</UserContext.Provider>;
}

// Context-ийг авах товч hook
export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser нь UserProvider дотор хэрэглэгдэх ёстой");
  return context;
}
