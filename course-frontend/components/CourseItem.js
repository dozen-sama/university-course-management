"use client";
import { memo, useState } from "react";

// neg hicheeliin mur. render hiigdeh bolgond console-d bichne
// heden udaa render hiigdsenig DevTools -> Console-oos toolno
function CourseItem({ course, isSelected, onSelect }) {
  console.log("Render:", course.code);
  const [likes, setLikes] = useState(0); // zuvhun ene muriin uuriin state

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

// React.memo: props (course, isSelected, onSelect) uurchlugduugui bol dahin render hiihgui
// etseg component (CourseSearch)-iin counter uurchlugduhud memo-gui bol buh mur dahin render hiigdene
// (huvilbar A buyu `variant-a` branch-d memo hiigeegui)
export default memo(CourseItem);
