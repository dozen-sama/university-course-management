// server component ("use client" baihgui): interactive zuilgui, zuvhun holboos haruuldag tul
// browser-t javascript ilgeeh shaardlagagui
import Link from "next/link";

const LINKS = [
  { href: "/", label: "Нүүр" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/courses", label: "Courses" },
  { href: "/students", label: "Students" },
  { href: "/reports", label: "Reports" },
  { href: "/assistant", label: "AI туслах" },
];

const RENDERING = [
  { href: "/courses-client", label: "CSR жишээ" },
  { href: "/courses-server", label: "SSR жишээ" },
  { href: "/about-courses", label: "SSG жишээ" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-title">Цэс</p>
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href}>
          {l.label}
        </Link>
      ))}
      <p className="sidebar-title">Лаб 3–4: Rendering</p>
      {RENDERING.map((l) => (
        <Link key={l.href} href={l.href}>
          {l.label}
        </Link>
      ))}
    </aside>
  );
}
