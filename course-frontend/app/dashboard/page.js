"use client"; // token n localStorage-d baidag tul ene huudas browser-t ajillah ystoi

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CourseActions, { canWrite as userCanWrite } from "@/components/CourseActions";
import UserInfo from "@/components/UserInfo";
import { useUser } from "@/context/UserContext";
import { apiFetch, clearToken } from "@/lib/api";

const EMPTY_FORM = { code: "", name: "", credits: "3", departmentId: "", teacherId: "", roomId: "" };

// songogdoogui select-iin utga "" baidag. API-d null esvel toogoor ilgeene
function toId(value) {
  return value === "" ? null : Number(value);
}

export default function DashboardPage() {
  const router = useRouter();
  const { user, setUser, loading: userLoading } = useUser(); // lab 5-6: hereglegchiig context-oos avna
  const [courses, setCourses] = useState([]);
  const [options, setOptions] = useState({ departments: [], teachers: [], rooms: [] });
  const [selected, setSelected] = useState(null); // delgerengui harj bui course
  const [form, setForm] = useState(null); // null: form haaltai, { id?: ... }: nemeh/zasah
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const [directResult, setDirectResult] = useState(""); // 403 turshiltiin ur dun

  // role-oos hamaarah erh (backend-iin bodlogotoi ijil). tovchnuud n CourseActions dotor
  const canWrite = userCanWrite(user);

  async function loadCourses() {
    setCourses(await apiFetch("/courses"));
  }

  // context hereglegchiig sergeej duusmagts jagsaaltiig tatna. nevtreegui bol /login ruu
  useEffect(() => {
    if (userLoading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    (async () => {
      try {
        const [courseList, departments, teachers, rooms] = await Promise.all([
          apiFetch("/courses"),
          apiFetch("/departments"),
          apiFetch("/teachers"),
          apiFetch("/rooms"),
        ]);
        setCourses(courseList);
        setOptions({ departments, teachers, rooms });
      } catch (err) {
        if (err.status === 401) {
          // token huchingui esvel hugatsaa n duussan -> dahin nevtreh
          clearToken();
          setUser(null);
          router.replace("/login");
          return;
        }
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [user, userLoading, router, setUser]);

  async function showDetails(course) {
    setError("");
    // relationship endpoint-uudaas bagsh, uruu, tenhimiig tatna
    // allSettled: neg n 404 butsaasan ch (jishee n bagsh onoogoogui) busad n haragdana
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
      setError(err.message); // jishee n 403 "Permission denied"
    }
  }

  // role-oos ul hamaaran DELETE huseltiig shuud ilgeene
  // student erheer darahad UI tovch nuugdsan ch backend uuruu 403 butsaadgiig batalna
  async function sendDirectDelete() {
    setDirectResult("");
    try {
      await apiFetch("/courses/1", { method: "DELETE" });
      setDirectResult("204: устгагдлаа (admin эрх)");
      await loadCourses();
    } catch (err) {
      setDirectResult(`${err.status}: ${err.message}`);
    }
  }

  function handleLogout() {
    clearToken();
    setUser(null);
    router.push("/login");
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  if (userLoading || loading) return <p>Ачаалж байна...</p>;

  return (
    <>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h1>Dashboard</h1>
        <div className="row">
          <UserInfo />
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
                <td>
                  <CourseActions course={course} onView={showDetails} onEdit={openEdit} onDelete={handleDelete} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Эрхийн туршилт: backend 403</h2>
        <p className="muted">
          Энэ товч role шалгахгүйгээр <code>DELETE /courses/1</code> хүсэлтийг шууд илгээнэ. student эсвэл teacher
          эрхээр дарвал backend 403 буцаана. (Анхаар: admin эрхээр дарвал 1-р хичээл үнэхээр устгагдана.)
        </p>
        <button className="danger" onClick={sendDirectDelete}>
          DELETE /courses/1 шууд илгээх
        </button>
        {directResult && <p className={directResult.startsWith("403") ? "error" : "success"}>{directResult}</p>}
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
