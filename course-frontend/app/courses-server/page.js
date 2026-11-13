// SSR (Server-Side Rendering): хүсэлт ирэх БҮРТ сервер API-аас өгөгдөл татаж,
// бэлэн HTML үүсгээд браузерт илгээнэ. "use client" байхгүй тул Server Component.

// Энэ хуудсыг build үед урьдчилан үүсгэхгүй, хүсэлт бүрт шинээр render хий
export const dynamic = "force-dynamic";

export default async function CoursesServerPage() {
  let courses = [];
  let error = "";
  try {
    // API_URL нь NEXT_PUBLIC_ биш тул зөвхөн серверт харагдана.
    // cache: "no-store" → fetch-ийн хариуг кэшлэхгүй, үргэлж шинэ өгөгдөл
    const res = await fetch(`${process.env.API_URL}/public/courses`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    courses = await res.json();
  } catch (err) {
    error = err.message;
  }

  return (
    <>
      <h1>Хичээлүүд (SSR)</h1>
      <p className="muted">Сервер хүсэлт бүрт HTML үүсгэнэ. Refresh хийх бүрт доорх цаг өөрчлөгдөнө.</p>
      {error && <p className="error">API-тай холбогдож чадсангүй: {error}</p>}
      <div className="card">
        <ul>
          {courses.map((c) => (
            <li key={c.id}>
              {c.code}: {c.name} ({c.credits} кредит)
            </li>
          ))}
        </ul>
        <p className="muted">Серверт render хийсэн цаг: {new Date().toLocaleTimeString("mn-MN")}</p>
      </div>
    </>
  );
}
