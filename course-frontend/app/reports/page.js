// /reports: Server Component. Тайлангийн хэсгүүд нь Client Component.
// Report компонентыг хоёр өөр аргаар lazy load хийсэн (хоёрыг нэг компонентод холиогүй):
//   ReportPanel        → React.lazy + Suspense
//   DynamicReportPanel → next/dynamic
// (Хувилбар A буюу `variant-a` branch-д EagerReportPanel-аар энгийн import хийсэн.)
import DynamicReportPanel from "@/components/DynamicReportPanel";
import ReportPanel from "@/components/ReportPanel";

export default function ReportsPage() {
  return (
    <>
      <h1>Reports</h1>
      <p className="muted">
        DevTools → Network → JS шүүлтүүр нээгээд товч дарахад шинэ JS файл татагдахыг хар.
      </p>
      <ReportPanel />
      <DynamicReportPanel />
    </>
  );
}
