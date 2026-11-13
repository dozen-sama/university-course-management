"use client";
// CSR (Client-Side Rendering): сервер хоосон хуудас (loading) илгээнэ.
// Браузер JavaScript-ээ ачаалсны дараа useEffect дотор API-аас өгөгдөл татаж render хийнэ.

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/api";

export default function CoursesClientPage() {
  const [courses, setCourses] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState("");
  const [loadedAt, setLoadedAt] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/public/courses`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setCourses(data);
        setLoadedAt(new Date().toLocaleTimeString());
        setStatus("success");
      })
      .catch((err) => {
        setError(err.message);
        setStatus("error");
      });
  }, []); // [] → зөвхөн анх нэг удаа ажиллана

  return (
    <>
      <h1>Хичээлүүд (CSR)</h1>
      <p className="muted">Өгөгдлийг браузер татсан. View Source хийхэд хичээлүүд HTML-д харагдахгүй.</p>
      {status === "loading" && <p>Ачаалж байна...</p>}
      {status === "error" && <p className="error">Алдаа: {error}</p>}
      {status === "success" && (
        <div className="card">
          <ul>
            {courses.map((c) => (
              <li key={c.id}>
                {c.code}: {c.name} ({c.credits} кредит)
              </li>
            ))}
          </ul>
          <p className="muted">Браузерт татсан цаг: {loadedAt}</p>
        </div>
      )}
    </>
  );
}
