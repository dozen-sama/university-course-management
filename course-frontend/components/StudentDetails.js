"use client";
// Оюутны дэлгэрэнгүй. app/students/page.js-ээс next/dynamic-ээр зөвхөн оюутан сонгоход ачаалагдана.
export default function StudentDetails({ student, onClose }) {
  return (
    <div className="card">
      <h2>
        {student.firstName} {student.lastName}
      </h2>
      <p>ID: {student.id}</p>
      <p>
        Имэйл: <a href={`mailto:${student.email}`}>{student.email}</a>
      </p>
      <button className="secondary" onClick={onClose}>
        Хаах
      </button>
    </div>
  );
}
