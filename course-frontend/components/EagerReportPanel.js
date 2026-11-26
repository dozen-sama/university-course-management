"use client";
// huvilbar A (`variant-a` branch-d ashiglana): Report-iig engiin import-oor shuud achaalna
// huudas neegdehed Report-iin JS anhnii bundle-d orj, hereglegch tailan haraagui ch tatagdana
import Report from "./Report";

export default function EagerReportPanel() {
  return (
    <div className="card">
      <h2>Тайлан (энгийн import, lazy-гүй)</h2>
      <Report />
    </div>
  );
}
