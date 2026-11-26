"use client";
// layout.js n server component tul context provider-iig (client component) end tusad n oroosan
import { UserProvider } from "@/context/UserContext";

export default function Providers({ children }) {
  return <UserProvider>{children}</UserProvider>;
}
