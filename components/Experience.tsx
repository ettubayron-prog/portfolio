const jobs = [
  {
    org: "Target",
    place: "Forest Hills, NY",
    role: "Small Format Team Member",
    dates: "Sept 2026 – Present",
    lines: [
      "Check out 50+ guests a shift, with no cash shortages.",
      "Find and hand out about 20 online pickup orders a shift.",
    ],
  },
  {
    org: "Academy of Innovative Technology High School",
    place: "Brooklyn, NY",
    role: "Teacher Assistant, English as a New Language (volunteer)",
    dates: "Sept 2025 – June 2026",
    lines: ["Asked my former ENL teacher to let me assist; supported English learners and newly arrived students in class."],
  },
  {
    org: "Academy of Innovative Technology High School",
    place: "Brooklyn, NY",
    role: "Main Office & School Store Assistant (volunteer)",
    dates: "Sept 2025 – June 2026",
    lines: ["Asked the main office if I could help; helped run the school snack store."],
  },
];

const honors = [
  "Ryan T. Herich Scholarship ($5,000)",
  "AP U.S. Government Academic Achievement Award",
  "NYC Public Schools Certificate of Recognition",
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Experience</h2>
      <ul className="mt-4 flex flex-col gap-6">
        {jobs.map((j) => (
          <li key={j.role}>
            <p className="font-semibold text-navy">
              {j.org}, <span className="font-normal">{j.place}</span>
            </p>
            <p className="text-sm text-navy/80">
              <i>{j.role}</i> · {j.dates}
            </p>
            <ul className="mt-1 list-disc pl-5">
              {j.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <h3 className="mt-8 font-serif text-xl font-semibold text-navy">Honors</h3>
      <ul className="mt-2 list-disc pl-5">
        {honors.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </section>
  );
}
