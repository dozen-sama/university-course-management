// SSG (static site generation): `npm run build` hiih uyd NEG UDAA API-aas ugugdul tatj HTML uusgene
// daraa n hen ch handsan ter belen HTML-iig ugnu (mash hurdan, gehdee ugugdul shinechlegdehgui)
// tiimees build hiihed backend (port 3000) ajillaj baih ystoi

export const dynamic = "force-static";

export default async function AboutCoursesPage() {
  let courses = [];
  let error = "";
  try {
    const res = await fetch(`${process.env.API_URL}/public/courses`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    courses = await res.json();
  } catch (err) {
    error = err.message;
  }

  return (
    <>
      <h1>Хичээлийн тухай (SSG)</h1>
      <p className="muted">
        Энэ хуудас build хийх үед үүссэн. Dashboard-оос хичээл нэмсэн ч дахин build хийтэл энд харагдахгүй.
      </p>
      {error && <p className="error">Build хийх үед API-тай холбогдож чадсангүй: {error}</p>}
      <div className="card">
        <ul>
          {courses.map((c) => (
            <li key={c.id}>
              {c.code}: {c.name} ({c.credits} кредит)
            </li>
          ))}
        </ul>
        <p className="muted">HTML үүсгэсэн цаг: {new Date().toLocaleTimeString("mn-MN")}</p>
      </div>
    </>
  );
}
