"use client";
// /students: token heregtei tul client component (token n localStorage-d)
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useUser } from "@/context/UserContext";
import { apiFetch } from "@/lib/api";

// StudentDetails-iig oyutan songoh hurtel achaalahgui
const StudentDetails = dynamic(() => import("@/components/StudentDetails"), {
  loading: () => <p>Ачаалж байна...</p>,
});

export default function StudentsPage() {
  const { user, loading: userLoading } = useUser();
  const [students, setStudents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  // user uurchlugduh bolgond (nevtreh, garah) jagsaaltiig dahin tatna
  useEffect(() => {
    if (!user) return; // nevtreegui esvel context hereglegchiig sergeej duusaagui
    apiFetch("/students")
      .then((data) => {
        setStudents(data.data); // lab 8: backend { success, data } helbereer butsaana
        setStatus("success");
      })
      .catch((err) => {
        setError(err.message);
        setStatus("error");
      });
  }, [user]); // zuvhun hereglegch soligdohod dahin tatna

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
