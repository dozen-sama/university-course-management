"use client";
// Хайлт (useState), шүүлт (useMemo), handler (useCallback), memo-той CourseItem.
import { useCallback, useMemo, useState } from "react";
import CourseItem from "./CourseItem";
import SearchBox from "./SearchBox";

// Нэр эсвэл кодоор, том жижиг үсэг ялгахгүй шүүнэ
function filterCourses(courses, query) {
  console.log("Filter ran:", JSON.stringify(query));
  const q = query.trim().toLowerCase();
  if (!q) return courses;
  return courses.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
}

export default function CourseSearch({ courses }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0); // хайлттай холбоогүй state: memo-гийн туршилтад

  // useMemo: courses эсвэл query өөрчлөгдсөн үед л дахин шүүнэ.
  // Counter дарахад шүүлт дахин хийгдэхгүй.
  const filtered = useMemo(() => filterCourses(courses, query), [courses, query]);

  // useCallback: render бүрт шинэ функц үүсгэхгүй, нэг л функцийг хадгална.
  // Шинэ функц бол memo(CourseItem) "props өөрчлөгдсөн" гэж үзээд дахин render хийнэ.
  const handleSelect = useCallback((id) => setSelectedId(id), []);

  const clear = useCallback(() => setQuery(""), []);

  return (
    <div className="card">
      <h2>Хайлт (Client Component)</h2>
      <SearchBox value={query} onChange={setQuery} onClear={clear} />
      <p className="muted">
        {filtered.length} / {courses.length} хичээл
      </p>
      {filtered.length === 0 ? (
        <p>Олдсонгүй</p>
      ) : (
        <ul className="course-list">
          {filtered.map((course) => (
            <CourseItem
              key={course.id}
              course={course}
              isSelected={course.id === selectedId}
              onSelect={handleSelect}
            />
          ))}
        </ul>
      )}
      <div className="row">
        <button className="secondary" onClick={() => setCounter(counter + 1)}>
          Counter: {counter}
        </button>
        <span className="muted">Дарж үзээд Console-оос &quot;Render:&quot; мөрийн тоог хар</span>
      </div>
    </div>
  );
}
