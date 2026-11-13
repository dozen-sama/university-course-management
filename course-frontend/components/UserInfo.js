"use client";
import { useUser } from "@/context/UserContext";

// Нэвтэрсэн хэрэглэгчийн нэр, эрхийг Context-оос авч харуулна
export default function UserInfo() {
  const { user, loading } = useUser();
  if (loading) return <span className="muted">...</span>;
  if (!user) return <span className="muted">Нэвтрээгүй</span>;
  return (
    <span>
      {user.username} <span className="badge">{user.role}</span>
    </span>
  );
}
