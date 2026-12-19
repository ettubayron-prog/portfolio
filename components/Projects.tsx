import { site } from "@/lib/site";
import DemoVideo from "./DemoVideo";
import Shots, { type Shot } from "./Shots";

type Project = {
  name: string;
  description: string;
  stack: string;
  links: { label: string; href: string }[];
  shots: Shot[];
  caption?: string;
  video?: string;
  why?: string;
  how: { title: string; body: string }[];
};

const phone = { width: 750, height: 1624 };
const web = { width: 390, height: 844 };

const projects: Project[] = [
  {
    name: "Money Coach",
    description:
      "A phone-first budgeting app that imports bank data, sorts spending with Claude and emails you before a bill is due. I built it to see where my money goes and to catch savings, like a student discount on a subscription I already pay for. I built it for my own money. The screens show sample data.",
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Claude API, Plaid, Resend, Vitest, GitHub Actions, Vercel",
    links: [{ label: "View repo", href: site.repoUrl }],
    video: site.demoVideo,
    caption: "demo data",
    shots: [
      { src: "/shots/home.webp", alt: "Money Coach home screen showing safe to spend and budgets", ...phone },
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
    description:
      "A free, searchable guide to the perks and discounts CUNY students get, filtered by college. Each perk links to its official source and shows when I last checked it.",
    stack: "Next.js, TypeScript, Tailwind CSS, Vitest, Vercel",
    links: [
      { label: "Live site", href: site.perksUrl },
      { label: "View repo", href: site.perksRepo },
    ],
    shots: [
      { src: "/shots/cuny-home.webp", alt: "CUNY Perks home page with search, categories and 62 perks", ...web },
      { src: "/shots/cuny-bmcc.webp", alt: "CUNY Perks list filtered to Borough of Manhattan Community College", ...web },
    ],
    why: "This December I signed up for Bloomberg Market Concepts and the site asked me for $149. Then I found out CUNY students can take it for free on the Bloomberg terminals at some CUNY colleges. The information existed, but it was buried in pages of text that most students never read. CUNY Perks puts 62 verified perks in one place, with as little text as possible, so nobody pays for something they already have.",
    // Add "How I built it" stories here; the heading stays hidden while this is empty.
    how: [],
  },
];

const subheading = "font-serif text-xl font-semibold text-navy";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Projects</h2>
      {projects.map((p) => (
        <article key={p.name} className="mt-4 rounded-lg border border-navy/20 bg-white p-4">
          <h3 className="font-serif text-2xl font-semibold text-navy">{p.name}</h3>
          <p className="mt-2">{p.description}</p>
          <p className="mt-2 text-sm text-navy/80">{p.stack}</p>
          <DemoVideo src={p.video ?? ""} title={`${p.name} demo video`} />
          <Shots shots={p.shots} caption={p.caption} />
          {p.why && (
            <div className="mt-8 border-t border-navy/15 pt-6">
              <h4 className={subheading}>Why I built it</h4>
              <p className="mt-2">{p.why}</p>
            </div>
          )}
          {p.how.length > 0 && (
            <div className="mt-8 border-t border-navy/15 pt-6">
              <h4 className={subheading}>How I built it</h4>
              <ol className="mt-3 flex flex-col gap-5">
                {p.how.map((s) => (
                  <li key={s.title}>
                    <h5 className="font-semibold text-navy">{s.title}</h5>
                    <p className="mt-1">{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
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
