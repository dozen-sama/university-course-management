"use client";
// React.lazy + Suspense: React-ийн өөрийн lazy loading.
// import("./Report") нь тусдаа JS файл (chunk) болж, товч дарах хүртэл татагдахгүй.
import { lazy, Suspense, useState } from "react";

const Report = lazy(() => import("./Report"));

export default function ReportPanel() {
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <h2>Тайлан: React.lazy + Suspense</h2>
      {show ? (
        // Report-ийн JS татагдаж дуустал fallback харагдана
        <Suspense fallback={<p>Тайлангийн компонентыг ачаалж байна...</p>}>
          <Report />
        </Suspense>
      ) : (
        <button onClick={() => setShow(true)}>Тайлан харуулах (React.lazy)</button>
      )}
    </div>
  );
}
