"use client";
import { memo, useState } from "react";

// Нэг хичээлийн мөр. Render хийгдэх бүрт console-д бичнэ.
// Хэдэн удаа render хийгдсэнийг DevTools → Console-оос тоолно.
function CourseItem({ course, isSelected, onSelect }) {
  console.log("Render:", course.code);
  const [likes, setLikes] = useState(0); // зөвхөн энэ мөрийн өөрийн state

  return (
    <li className={isSelected ? "course-item selected" : "course-item"}>
      <span>
        <strong>{course.code}</strong> {course.name} ({course.credits} кр)
      </span>
      <span className="row">
        <button className="secondary small" onClick={() => setLikes(likes + 1)}>
          👍 {likes}
        </button>
        <button className="small" onClick={() => onSelect(course.id)}>
          Сонгох
        </button>
      </span>
    </li>
  );
}

// React.memo: props (course, isSelected, onSelect) өөрчлөгдөөгүй бол дахин render хийхгүй.
// Эцэг компонент (CourseSearch)-ийн counter өөрчлөгдөхөд memo-гүй бол бүх мөр дахин render хийгдэнэ.
// (Хувилбар A буюу `variant-a` branch-д memo хийгээгүй.)
export default memo(CourseItem);
