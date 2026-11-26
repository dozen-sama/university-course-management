// /courses: server component. ugugdliig server deer tataad, interactive hesgiig client component-d damjuulna
import CourseBanner from "@/components/CourseBanner";
import CourseList from "@/components/CourseList";
import CourseSearch from "@/components/CourseSearch";
import CourseSelector from "@/components/CourseSelector";

const API_URL = process.env.API_URL;

// hicheel baing nemegdej, zasagddag tul cache-lehgui: huselt bolgond shineer tatna
async function getCourses() {
  const res = await fetch(`${API_URL}/public/courses`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Courses: HTTP ${res.status}`);
  return res.json();
}

// tenhimiin jagsaalt hovor uurchlugddug tul 60 second cache-lene
// 60 second dotor heden ch huselt irsen API-g dahin duudahgui, cache-ees ugnu
async function getDepartments() {
  const res = await fetch(`${API_URL}/public/departments`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Departments: HTTP ${res.status}`);
  return res.json();
}

export default async function CoursesPage() {
  let courses = [];
  let departments = [];
  let error = "";
  try {
    // hoyr huseltiig zereg ilgeene (negiig n duustal nuguug n huleehgui)
    [courses, departments] = await Promise.all([getCourses(), getDepartments()]);
  } catch (err) {
    error = err.message;
  }

  return (
    <>
      <CourseBanner />
      <h1>Courses</h1>
      {error && <p className="error">API-тай холбогдож чадсангүй: {error}</p>}

      <div className="card">
        <h2>Бүх хичээл (Server Component)</h2>
        <CourseList courses={courses} departments={departments} />
      </div>

      <CourseSearch courses={courses} />
      <CourseSelector courses={courses} />
    </>
  );
}
