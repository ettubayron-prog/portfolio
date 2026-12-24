const schools = [
  {
    name: "Borough of Manhattan Community College (CUNY)",
    place: "New York, NY",
    detail: "Associate degree in Computer Information Systems, expected May 2028. GPA 3.81",
  },
  {
    name: "University at Albany (dual enrollment)",
    detail: "AHIS 100 American Political and Social History I, college credit, completed January 2025",
  },
  {
    name: "Academy of Innovative Technology High School",
    place: "Brooklyn, NY",
    detail: "Graduated June 2026. GPA 3.7, Principal's Honor Roll every year",
  },
];

export default function Education() {
  return (
    <section id="education" className="wrap"><div className="shelf">
      <h2>Education</h2>
      <ul className="mt-4 flex flex-col gap-5">
        {schools.map((s) => (
          <li key={s.name}>
            <p className="font-semibold">
              {s.name}
              {s.place && <span className="font-normal">, {s.place}</span>}
            </p>
            <p>{s.detail}</p>
          </li>
        ))}
      </ul>
    </div></section>
  );
}
