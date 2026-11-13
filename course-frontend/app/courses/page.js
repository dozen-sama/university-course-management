// /courses: Server Component. Өгөгдлийг серверт татаж, интерактив хэсгийг Client Component-д дамжуулна.
import CourseBanner from "@/components/CourseBanner";
import CourseList from "@/components/CourseList";
import CourseSearch from "@/components/CourseSearch";
import CourseSelector from "@/components/CourseSelector";

const API_URL = process.env.API_URL;

// Хичээл байнга нэмэгдэж, засагддаг тул кэшлэхгүй: хүсэлт бүрт шинээр татна
async function getCourses() {
  const res = await fetch(`${API_URL}/public/courses`, { cache: "no-store" });
  if (!res.ok) throw new Error(`Courses: HTTP ${res.status}`);
  return res.json();
}

// Тэнхимийн жагсаалт ховор өөрчлөгддөг тул 60 секунд кэшлэнэ.
// 60 секундын дотор хэдэн ч хүсэлт ирсэн API-г дахин дуудахгүй, кэшээс өгнө.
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
    // Хоёр хүсэлтийг зэрэг илгээнэ (нэгийг нь дуустал нөгөөг нь хүлээхгүй)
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
