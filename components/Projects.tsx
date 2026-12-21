import { lastCommit } from "@/lib/lastCommit";
import { site } from "@/lib/site";
import DemoVideo from "./DemoVideo";
import Shots, { type Shot } from "./Shots";

type Project = {
  name: string;
  problem: string;
  built: string;
  stack: string;
  result: string;
  repo: string;
  links: { label: string; href: string }[];
  shots: Shot[];
  caption?: string;
  video?: string;
  poster?: string;
  how: { title: string; body: string }[];
};

const phone = { width: 750, height: 1624 };
const web = { width: 390, height: 844 };

const projects: Project[] = [
  {
    name: "Money Coach",
    problem: "I wanted to see where my Target paycheck was going.",
    built:
      "A phone-first budgeting app that imports my bank data, sorts my spending with Claude and warns me before a bill is due. I keep adding to it as I find new ways it can save me money.",
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Claude API, Plaid, Resend, Vitest, GitHub Actions, Vercel",
    result: "I use it for my own money. The public copy runs lint, typecheck, build and tests on every push.",
    repo: site.repoUrl,
    links: [{ label: "View repo", href: site.repoUrl }],
    video: site.demoVideo,
    poster: site.demoPoster,
    caption: "Sample data, Dec 2026",
    shots: [
      { src: "/shots/credit-goals.webp", alt: "Money Coach credit goals screen", ...phone },
      { src: "/shots/import.webp", alt: "Money Coach import screen with a statement preview", ...phone },
    ],
    how: [
      {
        title: "The paycheck that counted twice",
        body: "I logged a paycheck by hand with an estimated take-home, then imported my bank statement. The real deposit showed up as a second paycheck, because the two amounts were not equal. Now a payroll deposit within 3 days of a logged paycheck counts as the same money, and the real amount replaces my estimate.",
      },
      {
        title: "Keeping each user's data private",
        body: "Money Coach holds bank data, so one user must never see another's. I turned on Row Level Security for every table, which makes the database check who owns each row. Then I wrote a test that creates two users and checks that the second cannot read, change, delete or forge the first one's rows. It refuses to run against anything but a local database.",
      },
    ],
  },
  {
    name: "CUNY Perks",
    problem: "Bloomberg Market Concepts asked me for $149. CUNY students can take it free on the Bloomberg terminals at some campuses. The information was buried in pages most students never read.",
    built: "A free, searchable guide to CUNY student perks and discounts, filtered by college.",
    stack: "Next.js, TypeScript, Tailwind CSS, Vitest, Vercel",
    // TODO: add visitor numbers from Vercel Analytics once there is data. Show nothing until then.
    result: "Live. Each perk links to its official source and shows when I last checked it.",
    repo: site.perksRepo,
    links: [
      { label: "Live site", href: site.perksUrl },
      { label: "View repo", href: site.perksRepo },
    ],
    caption: "Dec 2026",
    shots: [
      { src: "/shots/cuny-home.webp", alt: "CUNY Perks home page with search and categories", ...web },
      { src: "/shots/cuny-bmcc.webp", alt: "CUNY Perks list filtered to Borough of Manhattan Community College", ...web },
    ],
    how: [
      {
        title: "The filter that hid free food",
        body: "When I picked BMCC in the college filter, the list dropped from 62 perks to 39. It was hiding five food pantries at other campuses that any CUNY student can use. I changed the filter so it hides only perks limited to a different college, and I added a test that fails if those pantries disappear again.",
      },
    ],
  },
];

const label = "font-serif text-lg font-semibold text-navy";

export default async function Projects() {
  const updated = await Promise.all(projects.map((p) => lastCommit(p.repo)));
  return (
    <section id="projects" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Projects</h2>
      {projects.map((p, i) => (
        <article key={p.name} className="mt-4 rounded-lg border border-navy/20 bg-white p-4">
          <h3 className="font-serif text-2xl font-semibold text-navy">{p.name}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-navy/80">
            <span aria-hidden className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
            </span>
            Active project · updated {updated[i]}
          </p>
          <DemoVideo src={p.video ?? ""} poster={p.poster} title={`${p.name} demo video`} />
          <dl className="mt-3 flex flex-col gap-3">
            <div>
              <dt className={label}>Problem</dt>
              <dd>{p.problem}</dd>
            </div>
            <div>
              <dt className={label}>What I built</dt>
              <dd>{p.built}</dd>
              <dd className="mt-1 text-sm text-navy/80">{p.stack}</dd>
            </div>
          </dl>
          <Shots shots={p.shots} caption={p.caption} />
          <h4 className={`${label} mt-4`}>The hard part</h4>
          {p.how.map((s, n) => (
            <details key={s.title} open={n === 0} className="border-b border-navy/10">
              <summary className="min-h-11 cursor-pointer py-2 font-semibold text-navy">{s.title}</summary>
              <p className="pb-3">{s.body}</p>
            </details>
          ))}
          <h4 className={`${label} mt-4`}>Result</h4>
          <p>{p.result}</p>
          <div className="mt-4 flex flex-wrap gap-6">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4">
                {l.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
