// next/image huvilbar:
//  - zurgiig WebP/AVIF bolgon shahaj, delgetsiin urgund tohirson hemjeegeer ugnu
//  - width/height medegdej baigaa tul zurag achaalagdahad huudas "usrehgui" (CLS = 0)
//  - placeholder="blur": achaalagdah hurtel budeg jijig huvilbar haruulna
import Image from "next/image";
import courseImage from "@/public/images/course.jpg"; // static import: hemjeeg build uyd avtomataar medne

export default function CourseBanner() {
  return (
    <Image
      src={courseImage}
      alt="Web System & Technology хичээлийн баннер"
      placeholder="blur"
      preload // huudasnii deed heseg baigaa tul turuulj achaalna (next 16-d priority-iin orond)
      sizes="(max-width: 960px) 100vw, 960px"
      style={{ width: "100%", height: "auto", borderRadius: 8 }}
    />
  );
}
