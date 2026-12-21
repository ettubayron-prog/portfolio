const skills = [
  { group: "Build", items: "TypeScript, React, Next.js, Tailwind CSS, shadcn/ui" },
  { group: "Data and APIs", items: "Supabase, SQL (Postgres), Claude API, Plaid, Resend" },
  { group: "Test and ship", items: "Vitest, GitHub, GitHub Actions, Vercel" },
  { group: "Also", items: "Excel, Spanish (native), English (fluent)" },
];

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Skills</h2>
      <dl className="mt-4 flex flex-col gap-3">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-semibold text-navy">{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
