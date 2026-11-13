import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Course Management",
  description: "M.SW322 Вэб систем ба технологи: University Course Management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <nav className="topnav">
          <Link href="/">Нүүр</Link>
          <Link href="/login">Нэвтрэх</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/courses-client">CSR</Link>
          <Link href="/courses-server">SSR</Link>
          <Link href="/about-courses">SSG</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
