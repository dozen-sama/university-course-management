// /reports: server component. tailangiin hesguud n client component
// Report component-iig hoyr uur argaar lazy load hiisen (hoyriig neg component-d holioogui):
//   ReportPanel        → React.lazy + Suspense
//   DynamicReportPanel → next/dynamic
// (huvilbar A buyu `variant-a` branch-d EagerReportPanel-aar engiin import hiisen)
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
