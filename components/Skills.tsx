const skills = [
  { group: "My projects run on", items: "TypeScript, React, Next.js, Tailwind CSS, shadcn/ui" },
  { group: "Data and APIs", items: "Supabase, Claude API, Plaid, Resend" },
  { group: "Test and ship", items: "Vitest, GitHub, GitHub Actions, Vercel" },
  { group: "Also", items: "Excel, Spanish (native), English (fluent)" },
];

export default function Skills() {
  return (
    <section id="skills" className="wrap"><div className="shelf">
      <h2>Skills</h2>
      <dl className="mt-4 flex flex-col gap-3">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-semibold">{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
    </div></section>
  );
}
