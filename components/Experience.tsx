const jobs = [
  {
    org: "Target",
    place: "Forest Hills, NY",
    role: "Small Format Team Member",
    dates: "Sept 2026–Present",
    lines: [
      "Check out 50+ guests a shift with no cash shortages.",
      "Find and hand out about 20 online pickup orders a shift.",
      "Trusted to open on my own on morning shifts.",
      "Help coworkers who are new to a task until they can do it alone.",
    ],
  },
  {
    org: "AOIT High School",
    place: "Brooklyn, NY",
    role: "Teacher Assistant, English as a New Language (volunteer)",
    dates: "Sept 2025–June 2026",
    lines: [
      "Asked my former ENL teacher if I could assist in her class.",
      "Helped about 20 English learners, 8 of whom came to me for help throughout every class.",
      "Helped students write their essays, then graded them with written feedback for the teacher to review; she kept my grade over 95% of the time.",
    ],
  },
  {
    org: "AOIT High School",
    place: "Brooklyn, NY",
    role: "Main Office & School Store Assistant (volunteer)",
    dates: "Sept 2025–June 2026",
    lines: [
      "Helped parents, students and staff with daily requests, from printing documents to preparing letters mailed to families.",
      "Ran the school store day to day: restocked, tracked what was running low, sold and handled returns.",
      "Logged every item sold so each day's cash count could be matched against sales.",
    ],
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
