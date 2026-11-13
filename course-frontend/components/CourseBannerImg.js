// Энгийн <img> хувилбар (Хувилбар A буюу `variant-a` branch-д ашиглана):
//  - Анхны 1600×500 JPG файлыг (≈72 KB) шууд татна, хэмжээг өөрчлөхгүй
//  - width/height заагаагүй бол ачаалагдах үед доорх агуулга доош "үсэрнэ" (layout shift)
export default function CourseBannerImg() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- харьцуулахын тулд санаатайгаар <img> ашигласан
    <img
      src="/images/course.jpg"
      alt="Web System & Technology хичээлийн баннер"
      style={{ width: "100%", height: "auto", borderRadius: 8 }}
    />
  );
}
