// engiin <img> huvilbar (huvilbar A buyu `variant-a` branch-d ashiglana):
//  - anhnii 1600x500 JPG failiig (~72 KB) shuud tatna, hemjeeg uurchlohgui
//  - width/height zaagaagui bol achaalagdah uyd doorh aguulga doosh "usrene" (layout shift)
export default function CourseBannerImg() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- haritsuulahiin tuld sanaataigaar <img> ashiglasan
    <img
      src="/images/course.jpg"
      alt="Web System & Technology хичээлийн баннер"
      style={{ width: "100%", height: "auto", borderRadius: 8 }}
    />
  );
}
