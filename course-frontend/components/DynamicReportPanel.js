"use client";
// next/dynamic: Next.js-ийн lazy loading (дотроо React.lazy + Suspense ашигладаг).
// Нэмэлт боломж: loading компонентыг шууд зааж, ssr: false-ээр серверт render хийхгүй байлгаж болно.
import dynamic from "next/dynamic";
import { useState } from "react";

const Report = dynamic(() => import("./Report"), {
  ssr: false, // Report нь localStorage-ийн token хэрэглэдэг тул зөвхөн браузерт render хийнэ
  loading: () => <p>Тайлангийн компонентыг ачаалж байна (next/dynamic)...</p>,
});

export default function DynamicReportPanel() {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <h2>Тайлан: next/dynamic</h2>
      {show ? <Report /> : <button onClick={() => setShow(true)}>Тайлан харуулах (next/dynamic)</button>}
    </div>
  );
}
