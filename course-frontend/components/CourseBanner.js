// next/image хувилбар:
//  - Зургийг WebP/AVIF болгон шахаж, дэлгэцийн өргөнд тохирсон хэмжээгээр өгнө
//  - width/height мэдэгдэж байгаа тул зураг ачаалагдахад хуудас "үсрэхгүй" (CLS = 0)
//  - placeholder="blur": ачаалагдах хүртэл бүдэг жижиг хувилбар харуулна
import Image from "next/image";
import courseImage from "@/public/images/course.jpg"; // static import: хэмжээг build үед автоматаар мэднэ

export default function CourseBanner() {
  return (
    <Image
      src={courseImage}
      alt="Web System & Technology хичээлийн баннер"
      placeholder="blur"
      preload // хуудасны дээд хэсэгт байгаа тул түрүүлж ачаална (Next 16-д priority-ийн оронд)
      sizes="(max-width: 960px) 100vw, 960px"
      style={{ width: "100%", height: "auto", borderRadius: 8 }}
    />
  );
}
