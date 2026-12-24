const jobs = [
  {
    org: "Target",
    place: "Forest Hills, NY",
    role: "Small Format Team Member",
    dates: "Sept 2026–Present",
    lines: [
      "Check out **50+ guests a shift** with **no cash shortages**.",
      "Find and hand out about **20 online pickup orders** a shift.",
      "Trusted to **open on my own** on morning shifts.",
      "**Help coworkers** who are new to a task until they can do it alone.",
    ],
  },
  {
    org: "AOIT High School",
    place: "Brooklyn, NY",
    role: "Teacher Assistant, English as a New Language (volunteer)",
    dates: "Sept 2025–June 2026",
    lines: [
      "Helped about **20 English learners**, 8 of whom came to me for help throughout every class.",
      "Helped students write their essays, then graded them with written feedback for the teacher to review; she **kept my grade over 95% of the time**.",
    ],
  },
  {
    org: "AOIT High School",
    place: "Brooklyn, NY",
    role: "Main Office & School Store Assistant (volunteer)",
    dates: "Sept 2025–June 2026",
    lines: [
      "Helped **parents, students and staff** with daily requests, from printing documents to preparing letters mailed to families.",
      "**Ran the school store** day to day: restocked, tracked what was running low, sold and handled returns.",
      "**Logged every item sold** so each day's cash count could be matched against sales.",
    ],
  },
];

const honors = [
  "Ryan T. Herich Scholarship ($5,000)",
  "AP U.S. Government Academic Achievement Award",
  "Cooperation in Government Certificate of Recognition, NYC Public Schools (2026)",
];

// **Bold** marks the part a reader should catch while skimming.
const bold = (line: string) => line.split("**").map((t, i) => (i % 2 ? <b key={i} className="font-semibold">{t}</b> : t));

export default function Experience() {
  return (
    <section id="experience" className="wrap"><div className="shelf">
      <h2>Experience</h2>
      <div>
        <ul className="divide-y divide-black/15">
          {jobs.map((j) => (
            <li key={j.role} className="py-7 first:pt-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-xl font-semibold tracking-tight">{j.org}</h3>
                <p className="text-sm text-black/65">{j.dates}</p>
              </div>
              <p className="text-black/65">{j.role}{"\u00a0"}· {j.place}</p>
              <ul className="mt-3 flex max-w-[68ch] list-disc flex-col gap-1.5 pl-5">
                {j.lines.map((l) => (
                  <li key={l}>{bold(l)}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <h3 className="border-t border-black/15 pt-7 text-xl font-semibold tracking-tight">Honors</h3>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5">
          {honors.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </div></section>
  );
}
