"use client";
// React.lazy + Suspense: react-iin uuriin lazy loading
// import("./Report") n tusdaa JS fail (chunk) bolj, tovch darah hurtel tatagdahgui
import { lazy, Suspense, useState } from "react";

const Report = lazy(() => import("./Report"));

export default function ReportPanel() {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <h2>Тайлан: React.lazy + Suspense</h2>
      {show ? (
        // Report-iin JS tatagdaj duustal fallback haragdana
        <Suspense fallback={<p>Тайлангийн компонентыг ачаалж байна...</p>}>
          <Report />
        </Suspense>
      ) : (
        <button onClick={() => setShow(true)}>Тайлан харуулах (React.lazy)</button>
      )}
    </div>
  );
}
