"use client";
// Role-оос хамаарч товч харуулна (useContext-оос хэрэглэгч авна).
//   student: зөвхөн "Дэлгэрэнгүй"
//   teacher: + "Засах"
//   admin:   + "Устгах"
// Товч нуух нь зөвхөн UI. Жинхэнэ хамгаалалт нь backend-ийн 403.
import { useUser } from "@/context/UserContext";

export function canWrite(user) {
  return user?.role === "admin" || user?.role === "teacher";
}

export function canDelete(user) {
  return user?.role === "admin";
}

export default function CourseActions({ course, onView, onEdit, onDelete }) {
  const { user } = useUser();

  return (
    <span className="row">
      <button className="secondary small" onClick={() => onView(course)}>
        Дэлгэрэнгүй
      </button>
      {canWrite(user) && (
        <button className="secondary small" onClick={() => onEdit(course)}>
          Засах
        </button>
      )}
      {canDelete(user) && (
        <button className="danger small" onClick={() => onDelete(course)}>
          Устгах
        </button>
      )}
    </span>
  );
}
