"use client";
// hailt (useState), shuult (useMemo), handler (useCallback), memo-toi CourseItem
import { useCallback, useMemo, useState } from "react";
import CourseItem from "./CourseItem";
import SearchBox from "./SearchBox";

// ner esvel kodoor, tom jijig useg ylgahgui shuune
function filterCourses(courses, query) {
  console.log("Filter ran:", JSON.stringify(query));
  const q = query.trim().toLowerCase();
  if (!q) return courses;
  return courses.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q));
}

export default function CourseSearch({ courses }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [counter, setCounter] = useState(0); // hailttai holbogui state: memo-giin turshiltad

  // useMemo: courses esvel query uurchlugdsun uyd l dahin shuune
  // counter darahad shuult dahin hiigdehgui
  const filtered = useMemo(() => filterCourses(courses, query), [courses, query]);

  // useCallback: render bolgond shine function uusgehgui, neg l function-iig hadgalna
  // shine function bol memo(CourseItem) "props uurchlugdsun" gej uzeed dahin render hiine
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
