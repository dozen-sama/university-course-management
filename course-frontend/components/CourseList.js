// Server Component: өгөгдлийг серверт аваад бэлэн HTML болгон илгээнэ.
// Интерактив зүйлгүй (товч, state байхгүй) тул "use client" хэрэггүй. Браузерт JS илгээгдэхгүй.
export default function CourseList({ courses, departments }) {
  // departmentId → тэнхимийн нэр гэсэн хүснэгт
  const departmentNames = Object.fromEntries(departments.map((d) => [d.id, d.name]));

  return (
    <table>
      <thead>
        <tr>
          <th>Код</th>
          <th>Нэр</th>
          <th>Кредит</th>
          <th>Тэнхим</th>
        </tr>
      </thead>
      <tbody>
        {courses.map((c) => (
          <tr key={c.id}>
            <td>{c.code}</td>
            <td>{c.name}</td>
            <td>{c.credits}</td>
            <td>{departmentNames[c.departmentId] || "—"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
