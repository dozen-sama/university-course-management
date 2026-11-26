"use client";
// useContext: nevtersen hereglegchiin medeelliig buh component-d props damjuulahgui hurgene
// Header, Dashboard, CourseActions geh met haana ch `const { user } = useUser()` gej avna

import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch, clearToken, getToken } from "@/lib/api";

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // { username, role } esvel null
  const [loading, setLoading] = useState(true); // hereglegchiig sergeej duusaagui baina

  // huudas refresh hiihed state arildag. localStorage-d token baival /auth/me-ees hereglegchiig sergeene
  useEffect(() => {
    async function restoreUser() {
      if (getToken()) {
        try {
          const me = await apiFetch("/auth/me");
          setUser({ username: me.username, role: me.role });
        } catch {
          clearToken(); // token huchingui esvel hugatsaa duussan
        }
      }
      setLoading(false);
    }
    restoreUser();
  }, []);

  return <UserContext.Provider value={{ user, setUser, loading }}>{children}</UserContext.Provider>;
}

// context-iig avah tovch hook
export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser нь UserProvider дотор хэрэглэгдэх ёстой");
  return context;
}
