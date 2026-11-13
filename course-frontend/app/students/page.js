"use client";
// /students: token шаардлагатай тул Client Component (token нь localStorage-д).
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import { apiFetch } from "@/lib/api";

// StudentDetails-ийг оюутан сонгох хүртэл ачаалахгүй
const StudentDetails = dynamic(() => import("@/components/StudentDetails"), {
  loading: () => <p>Ачаалж байна...</p>,
});

export default function StudentsPage() {
  const { user, loading: userLoading } = useUser();
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // user өөрчлөгдөх бүрт (нэвтрэх, гарах) жагсаалтыг дахин татна
  useEffect(() => {
    if (!user) return; // нэвтрээгүй эсвэл Context хэрэглэгчийг сэргээж дуусаагүй
    apiFetch("/students")
      .then((data) => {
        setStudents(data);
        setStatus("success");
      })
      .catch((err) => {
        setError(err.message);
        setStatus("error");
      });
  }, [user]); // зөвхөн хэрэглэгч солигдоход дахин татна

  return (
    <>
      <h1>Students</h1>
      {!userLoading && !user ? (
        <p className="error">Оюутны жагсаалт харахын тулд нэвтэрнэ үү</p>
      ) : (
        <StudentList status={status} error={error} students={students} onSelect={setSelected} />
      )}
      {selected && <StudentDetails student={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

function StudentList({ status, error, students, onSelect }) {
  return (
    <>
      {status === "loading" && <p>Ачаалж байна...</p>}
      {status === "error" && <p className="error">{error}</p>}
      {status === "success" && (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Нэр</th>
                <th>Имэйл</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>
                    {s.firstName} {s.lastName}
                  </td>
                  <td>{s.email}</td>
                  <td>
                    <button className="secondary small" onClick={() => onSelect(s)}>
                      Дэлгэрэнгүй
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
