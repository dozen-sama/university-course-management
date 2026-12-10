"use client";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function CourseLiveUpdates({ courseId }) {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL);
    // holbogdoh (dahin holbogdoh) bolgond uruundee orno
    socket.on("connect", () => socket.emit("joinCourse", String(courseId)));

    socket.on("courseUpdated", (data) => {
      console.log("Live update:", data);
      setUpdates((prev) => [...prev, data]);
    });

    return () => socket.disconnect(); // component ustahad salna
  }, [courseId]);

  return (
    <div className="card">
      <h2>Course {courseId} room</h2>
      {updates.length === 0 && <p>Мэдэгдэл хүлээж байна...</p>}
      {updates.map((u, i) => (
        <p key={i}>🔔 {u.message}: {u.title}</p>
      ))}
    </div>
  );
}