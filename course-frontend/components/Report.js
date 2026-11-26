"use client";
// tailan: toonuudiig API-aas boditoor tatj tootsoolno
// ene component-iig ReportPanel (React.lazy) ba DynamicReportPanel (next/dynamic) hoyr
// tus tusdaa "heregtei uyd n" achaaldag tul huudasnii anhnii JS-d orodoggui
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function Report() {
  const [status, setStatus] = useState("loading");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      // lab 8: students { success, data } butsaana. student role 403 avdag tul null bolgood busad tailan haragdana
      apiFetch("/students").then((res) => res.data).catch(() => null),
      apiFetch("/courses"),
      apiFetch("/teachers"),
      apiFetch("/departments"),
      apiFetch("/rooms"),
    ])
      .then(([students, courses, teachers, departments, rooms]) => {
        setData({ students, courses, teachers, departments, rooms });
        setStatus("success");
      })
      .catch((err) => {
        setError(err.status === 401 ? "Тайлан харахын тулд нэвтэрнэ үү (401)" : err.message);
        setStatus("error");
      });
  }, []);

  if (status === "loading") return <p>Тайлангийн өгөгдлийг татаж байна...</p>;
  if (status === "error") return <p className="error">{error}</p>;

  const { students, courses, teachers, departments, rooms } = data;
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0);
  const totalCapacity = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const avgCapacity = rooms.length ? (totalCapacity / rooms.length).toFixed(1) : 0;

  // tenhim bolgonii hicheel, bagshiin too
  const byDepartment = departments.map((d) => ({
    name: d.name,
    courses: courses.filter((c) => c.departmentId === d.id).length,
    teachers: teachers.filter((t) => t.departmentId === d.id).length,
  }));
  const maxCourses = Math.max(1, ...byDepartment.map((d) => d.courses));

  return (
    <div>
      <div className="stats">
        <Stat label="Оюутан" value={students ? students.length : "—"} />
        <Stat label="Хичээл" value={courses.length} />
        <Stat label="Багш" value={teachers.length} />
        <Stat label="Тэнхим" value={departments.length} />
        <Stat label="Нийт кредит" value={totalCredits} />
        <Stat label="Өрөөний дундаж багтаамж" value={avgCapacity} />
      </div>
      <h3>Тэнхимээр</h3>
      <table>
        <thead>
          <tr>
            <th>Тэнхим</th>
            <th>Хичээл</th>
            <th>Багш</th>
            <th style={{ width: "40%" }}></th>
          </tr>
        </thead>
        <tbody>
          {byDepartment.map((d) => (
            <tr key={d.name}>
              <td>{d.name}</td>
              <td>{d.courses}</td>
              <td>{d.teachers}</td>
              <td>
                <div className="bar" style={{ width: `${(d.courses / maxCourses) * 100}%` }} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">Тооцоолсон цаг: {new Date().toLocaleTimeString("mn-MN")}</p>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="muted">{label}</div>
    </div>
  );
}
