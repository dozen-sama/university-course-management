"use client";
// client component: context-oos hereglegch avah, logout tovch darah zereg interactive uildeltei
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
    setUser(null); // context shinechlegdehed Header, Dashboard zereg buh hereglegch avtomataar dahin render hiigdene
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
      <Link href="/assistant">AI туслах</Link>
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
