// server component: ugugdliig server deer avaad belen HTML bolgon ilgeene
// interactive zuilgui (tovch, state baihgui) tul "use client" hereggui. browser-t JS ilgeegdehgui
export default function CourseList({ courses, departments }) {
  // departmentId -> tenhimiin ner gesen husnegt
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
