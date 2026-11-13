"use client"; // token нь localStorage-д байдаг тул энэ хуудас браузерт ажиллах ёстой

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch, clearToken, getToken } from "@/lib/api";

const EMPTY_FORM = { code: "", name: "", credits: "3", departmentId: "", teacherId: "", roomId: "" };

// Сонгогдоогүй select-ийн утга "" байдаг. API-д null эсвэл тоогоор илгээнэ.
function toId(value) {
  return value === "" ? null : Number(value);
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [options, setOptions] = useState({ departments: [], teachers: [], rooms: [] });
  const [selected, setSelected] = useState(null); // дэлгэрэнгүй харж буй course
  const [form, setForm] = useState(null); // null: form хаалттай, { id?: ... }: нэмэх/засах
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Role-оос хамаарах эрх (backend-ийн бодлоготой ижил).
  // Товчийг нуух нь зөвхөн UI. Жинхэнэ хамгаалалт нь backend-ийн 403.
  const canWrite = user?.role === "admin" || user?.role === "teacher";
  const canDelete = user?.role === "admin";

  async function loadCourses() {
    setCourses(await apiFetch("/courses"));
  }

  // Хуудас нээгдэхэд нэг удаа: token шалгаад хэрэглэгч, жагсаалтыг татна
  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    (async () => {
      try {
        const [me, courseList, departments, teachers, rooms] = await Promise.all([
          apiFetch("/auth/me"),
          apiFetch("/courses"),
          apiFetch("/departments"),
          apiFetch("/teachers"),
          apiFetch("/rooms"),
        ]);
        setUser(me);
        setCourses(courseList);
        setOptions({ departments, teachers, rooms });
      } catch (err) {
        if (err.status === 401) {
          // token хүчингүй эсвэл хугацаа нь дууссан → дахин нэвтрэх
          clearToken();
          router.replace("/login");
          return;
        }
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  async function showDetails(course) {
    setError("");
    // Relationship endpoint-уудаас багш, өрөө, тэнхимийг татна.
    // allSettled: нэг нь 404 буцаасан ч (жишээ нь багш оноогоогүй) бусад нь харагдана.
    const [teacher, room, department] = await Promise.allSettled([
      apiFetch(`/courses/${course.id}/teacher`),
      apiFetch(`/courses/${course.id}/room`),
      apiFetch(`/courses/${course.id}/department`),
    ]);
    setSelected({
      ...course,
      teacher: teacher.value,
      room: room.value,
      department: department.value,
    });
  }

  function openCreate() {
    setForm({ ...EMPTY_FORM });
  }

  function openEdit(course) {
    setForm({
      id: course.id,
      code: course.code,
      name: course.name,
      credits: String(course.credits),
      departmentId: course.departmentId ? String(course.departmentId) : "",
      teacherId: course.teacherId ? String(course.teacherId) : "",
      roomId: course.roomId ? String(course.roomId) : "",
    });
  }

  async function handleSave(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    const body = {
      code: form.code,
      name: form.name,
      credits: Number(form.credits),
      departmentId: toId(form.departmentId),
      teacherId: toId(form.teacherId),
      roomId: toId(form.roomId),
    };
    try {
      if (form.id) {
        await apiFetch(`/courses/${form.id}`, { method: "PUT", body });
        setMessage("Хичээл засагдлаа");
      } else {
        await apiFetch("/courses", { method: "POST", body });
        setMessage("Хичээл нэмэгдлээ");
      }
      setForm(null);
      await loadCourses();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(course) {
    if (!window.confirm(`${course.code} хичээлийг устгах уу?`)) return;
    setError("");
    setMessage("");
    try {
      await apiFetch(`/courses/${course.id}`, { method: "DELETE" });
      setMessage("Хичээл устгагдлаа");
      if (selected?.id === course.id) setSelected(null);
      await loadCourses();
    } catch (err) {
      setError(err.message); // жишээ нь 403 "Permission denied"
    }
  }

  function handleLogout() {
    clearToken();
    router.push("/login");
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (loading) return <p>Ачаалж байна...</p>;

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Dashboard</h1>
        <div className="row">
          {user && (
            <span>
              {user.username} <span className="badge">{user.role}</span>
            </span>
          )}
          <button className="secondary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <div className="card">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h2>Хичээлүүд</h2>
          {canWrite && <button onClick={openCreate}>+ Хичээл нэмэх</button>}
        </div>
        <table>
          <thead>
            <tr>
              <th>Код</th>
              <th>Нэр</th>
              <th>Кредит</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id}>
                <td>{course.code}</td>
                <td>{course.name}</td>
                <td>{course.credits}</td>
                <td className="row">
                  <button className="secondary" onClick={() => showDetails(course)}>
                    Дэлгэрэнгүй
                  </button>
                  {canWrite && (
                    <button className="secondary" onClick={() => openEdit(course)}>
                      Засах
                    </button>
                  )}
                  {canDelete && (
                    <button className="danger" onClick={() => handleDelete(course)}>
                      Устгах
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="card">
          <h2>
            {selected.code}: {selected.name}
          </h2>
          <p>Кредит: {selected.credits}</p>
          <p>Тэнхим: {selected.department ? selected.department.name : "—"}</p>
          <p>
            Багш: {selected.teacher ? `${selected.teacher.firstName} ${selected.teacher.lastName}` : "—"}
          </p>
          <p>Өрөө: {selected.room ? `${selected.room.code} (${selected.room.building}-р байр)` : "—"}</p>
          <button className="secondary" onClick={() => setSelected(null)}>
            Хаах
          </button>
        </div>
      )}

      {form && (
        <div className="card">
          <h2>{form.id ? "Хичээл засах" : "Хичээл нэмэх"}</h2>
          <form onSubmit={handleSave}>
            <label>
              Код
              <input value={form.code} onChange={update("code")} required />
            </label>
            <label>
              Нэр
              <input value={form.name} onChange={update("name")} required />
            </label>
            <label>
              Кредит
              <input type="number" min="1" value={form.credits} onChange={update("credits")} required />
            </label>
            <label>
              Тэнхим
              <select value={form.departmentId} onChange={update("departmentId")}>
                <option value="">—</option>
                {options.departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Багш
              <select value={form.teacherId} onChange={update("teacherId")}>
                <option value="">—</option>
                {options.teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.firstName} {t.lastName}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Өрөө
              <select value={form.roomId} onChange={update("roomId")}>
                <option value="">—</option>
                {options.rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.code}
                  </option>
                ))}
              </select>
            </label>
            <div className="row">
              <button type="submit">Хадгалах</button>
              <button type="button" className="secondary" onClick={() => setForm(null)}>
                Болих
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
