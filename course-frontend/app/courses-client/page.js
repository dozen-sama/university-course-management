"use client";
// CSR (client-side rendering): server hooson huudas (loading) ilgeene
// browser javascript-ee achaalsnii daraa useEffect dotor API-aas ugugdul tatj render hiine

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
  }, []); // [] -> zuvhun anh neg udaa ajillana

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
