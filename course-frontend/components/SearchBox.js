"use client";
// Хайлтын талбар ба "Цэвэрлэх" товч. Утгаа өөрөө хадгалахгүй, эцэг компонентоос (CourseSearch) авна
// (controlled component).
export default function SearchBox({ value, onChange, onClear }) {
  return (
    <div className="row">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Хичээлийн нэр эсвэл кодоор хайх..."
        aria-label="Хайх"
      />
      <button className="secondary" onClick={onClear} disabled={!value}>
        Цэвэрлэх
      </button>
    </div>
  );
}
