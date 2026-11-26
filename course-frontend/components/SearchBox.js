"use client";
// haihiin talbar ba "Цэвэрлэх" tovch. utgaa uuruu hadgalahgui, etseg component-oos (CourseSearch) avna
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
