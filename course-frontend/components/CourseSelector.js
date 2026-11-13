"use client";
// Dropdown-оос хичээл сонгоход дэлгэрэнгүйг API-аас татна.
// Loading / Success / Error гэсэн 3 төлөвийг useState-ээр удирдана.
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function CourseSelector({ courses }) {
  const [selectedId, setSelectedId] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [details, setDetails] = useState(null);
  const [error, setError] = useState("");

  // selectedId өөрчлөгдөх бүрт ажиллана. Dependency массивт [selectedId]-г заавал бичнэ,
  // эс бөгөөс шинэ сонголтод дахин ажиллахгүй (эсвэл [] гүй бол render бүрт ажиллаж хязгааргүй давталт үүснэ).
  useEffect(() => {
    if (!selectedId) return;
    let cancelled = false; // хэрэглэгч хурдан өөр хичээл сонговол хуучин хариуг үл тооно

    async function load() {
      setStatus("loading");
      setError("");
      try {
        const [teacher, room, department] = await Promise.all([
          apiFetch(`/courses/${selectedId}/teacher`).catch(() => null),
          apiFetch(`/courses/${selectedId}/room`).catch(() => null),
          apiFetch(`/courses/${selectedId}/department`),
        ]);
        if (cancelled) return;
        setDetails({ teacher, room, department });
        setStatus("success");
      } catch (err) {
        if (cancelled) return;
        setError(err.status === 401 ? "Дэлгэрэнгүйг харахын тулд нэвтэрнэ үү (401)" : err.message);
        setStatus("error");
      }
    }
    load();

    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const course = courses.find((c) => String(c.id) === selectedId);

  return (
    <div className="card">
      <h2>Хичээлийн дэлгэрэнгүй</h2>
      <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} aria-label="Хичээл сонгох">
        <option value="">— Хичээл сонгох —</option>
        {courses.map((c) => (
          <option key={c.id} value={c.id}>
            {c.code}: {c.name}
          </option>
        ))}
      </select>
      {status === "loading" && <p>Ачаалж байна...</p>}
      {status === "error" && <p className="error">{error}</p>}
      {status === "success" && course && (
        <div>
          <p className="success">Амжилттай ачааллаа</p>
          <p>
            <strong>{course.code}</strong>: {course.name}, {course.credits} кредит
          </p>
          <p>Тэнхим: {details.department?.name || "—"}</p>
          <p>Багш: {details.teacher ? `${details.teacher.firstName} ${details.teacher.lastName}` : "—"}</p>
          <p>Өрөө: {details.room ? `${details.room.code} (${details.room.capacity} суудал)` : "—"}</p>
        </div>
      )}
    </div>
  );
}
