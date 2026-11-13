"use client";
// layout.js нь Server Component тул Context Provider-ийг (Client Component) энд тусад нь ороосон.
import { UserProvider } from "@/context/UserContext";

export default function Providers({ children }) {
  return <UserProvider>{children}</UserProvider>;
}
