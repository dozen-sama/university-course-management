// SSR (server-side rendering): huselt ireh BOLGOND server API-aas ugugdul tatj,
// belen HTML uusgeed browser-t ilgeene. "use client" baihgui tul server component

// ene huudsiig build uyd urid n uusgehgui, huselt bolgond shineer render hiine
export const dynamic = "force-dynamic";

export default async function CoursesServerPage() {
  let courses = [];
  let error = "";
  try {
    // API_URL n NEXT_PUBLIC_ bish tul zuvhun server-t haragdana
    // cache: "no-store" -> fetch-iin hariug cache-lehgui, urgelj shine ugugdul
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
