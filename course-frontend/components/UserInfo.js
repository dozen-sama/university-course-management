"use client";
import { useUser } from "@/context/UserContext";

// nevtersen hereglegchiin ner, erhiig context-oos avch haruulna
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
