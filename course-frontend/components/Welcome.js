"use client";
// server component (app/page.js) dotor bairlasan jijig client component-iin jishee
// huudasnii ihenh n server deer render hiigdej, zuvhun ene heseg l browser-t interactive bolno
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
