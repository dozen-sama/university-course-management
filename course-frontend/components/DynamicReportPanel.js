"use client";
// next/dynamic: next.js-iin lazy loading (dotroo React.lazy + Suspense ashigladag)
// nemelt n loading component-iig shuud zaaj, ssr: false-eer server deer render hiihgui baij bolno
import dynamic from "next/dynamic";
import { useState } from "react";

const Report = dynamic(() => import("./Report"), {
  ssr: false, // Report n localStorage-iin token heregledeg tul zuvhun browser-t render hiine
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
