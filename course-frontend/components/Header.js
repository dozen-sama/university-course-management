"use client";
// Client Component: Context-оос хэрэглэгч авах, Logout товч дарах зэрэг интерактив үйлдэлтэй
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { clearToken } from "@/lib/api";
import UserInfo from "./UserInfo";

export default function Header() {
  const { user, setUser } = useUser();
  const router = useRouter();

  function handleLogout() {
    clearToken();
    setUser(null); // Context шинэчлэгдэхэд Header, Dashboard зэрэг бүх хэрэглэгч автоматаар дахин render хийгдэнэ
    router.push("/login");
  }

  return (
    <nav className="topnav">
      <Link href="/" className="brand">
        Course Management
      </Link>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/courses">Courses</Link>
      <Link href="/students">Students</Link>
      <Link href="/reports">Reports</Link>
      <span className="spacer" />
      <UserInfo />
      {user ? (
        <button className="secondary small" onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <Link href="/login">Нэвтрэх</Link>
      )}
    </nav>
  );
}
