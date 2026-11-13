"use client";
// Server Component (app/page.js) дотор байрласан жижиг Client Component-ийн жишээ.
// Хуудасны ихэнх нь серверт render хийгдэж, зөвхөн энэ хэсэг л браузерт интерактив болно.
import { useState } from "react";
import { useUser } from "@/context/UserContext";

export default function Welcome() {
  const { user } = useUser();
  const [likes, setLikes] = useState(0);

  return (
    <div className="card">
      <p>Сайн байна уу, {user ? user.username : "зочин"}!</p>
      <button onClick={() => setLikes(likes + 1)}>👍 {likes}</button>
      <p className="muted">Энэ товч Client Component дотор байгаа тул дарж болно (useState).</p>
    </div>
  );
}
