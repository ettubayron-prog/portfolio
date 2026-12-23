const schools = [
  {
    name: "Borough of Manhattan Community College (CUNY)",
    place: "New York, NY",
    detail: "A.A.S. in Computer Information Systems, expected May 2028. GPA 3.81",
  },
  {
    name: "University at Albany (dual enrollment)",
    detail: "AHIS 100 American Political and Social History I, college credit, completed January 2025",
  },
  {
    name: "Academy of Innovative Technology High School",
    place: "Brooklyn, NY",
    detail: "Graduated June 2026. GPA 3.7, Principal's Honor Roll all three years",
  },
];

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Education</h2>
      <ul className="mt-4 flex flex-col gap-5">
        {schools.map((s) => (
          <li key={s.name}>
            <p className="font-semibold text-navy">
              {s.name}
              {s.place && <span className="font-normal">, {s.place}</span>}
            </p>
            <p>{s.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
