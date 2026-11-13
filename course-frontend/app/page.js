import Link from "next/link";
import Welcome from "@/components/Welcome";

// Нүүр хуудас: Server Component. Зөвхөн <Welcome /> нь Client Component.
export default function Home() {
  return (
    <>
      <h1>University Course Management</h1>
      <Welcome />
      <div className="card">
        <p>M.SW322 Вэб систем ба технологи, лаборатори №3–6.</p>
        <ul>
          <li>
            <Link href="/courses">Courses</Link>: Server Component жагсаалт, хайлт (useState, useMemo), memo
          </li>
          <li>
            <Link href="/students">Students</Link>: token-той fetch, next/dynamic-ээр StudentDetails
          </li>
          <li>
            <Link href="/reports">Reports</Link>: React.lazy болон next/dynamic-ээр тайлан ачаалах
          </li>
          <li>
            <Link href="/dashboard">Dashboard</Link>: role-оос хамаарах товч (CourseActions)
          </li>
        </ul>
      </div>
    </>
  );
}
