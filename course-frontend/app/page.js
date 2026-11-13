import Link from "next/link";

// Нүүр хуудас (Server Component: "use client" байхгүй тул серверт render хийгдэнэ)
export default function Home() {
  return (
    <>
      <h1>University Course Management</h1>
      <div className="card">
        <p>M.SW322 Вэб систем ба технологи, лаборатори №3–4.</p>
        <ul>
          <li><Link href="/login">Нэвтрэх</Link> → <Link href="/dashboard">Dashboard</Link></li>
          <li><Link href="/courses-client">CSR: /courses-client</Link> (браузерт fetch)</li>
          <li><Link href="/courses-server">SSR: /courses-server</Link> (хүсэлт бүрт серверт)</li>
          <li><Link href="/about-courses">SSG: /about-courses</Link> (build хийхэд нэг удаа)</li>
        </ul>
      </div>
    </>
  );
}
