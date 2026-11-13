"use client";
// Хувилбар A (`variant-a` branch-д ашиглана): Report-ийг энгийн import-оор шууд ачаална.
// Хуудас нээгдэхэд Report-ийн JS анхны bundle-д орж, хэрэглэгч тайлан хараагүй ч татагдана.
import Report from "./Report";

export default function EagerReportPanel() {
  return (
    <div className="card">
      <h2>Тайлан (энгийн import, lazy-гүй)</h2>
      <Report />
    </div>
  );
}
