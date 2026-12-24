import { lastCommit } from "@/lib/lastCommit";
import { site } from "@/lib/site";
import DemoVideo from "./DemoVideo";
import Phone, { type Shot } from "./Phone";

type Project = {
  name: string;
  // The outcome, in one line. Read before anything else on the card.
  headline: string;
  problem: string;
  built: string;
  stack: string;
  result: string;
  repo: string;
  links: { label: string; href: string }[];
  // Background and text colors of the scene, taken from the app itself.
  scene: string;
  shots: Shot[];
  caption: string;
  video?: string;
  poster?: string;
  how: { title: string; body: string }[];
};

const phone = { width: 780, height: 1688 };
const web = { width: 390, height: 844 };
const raw = "https://raw.githubusercontent.com/ettubayron-prog";
const coach = `${raw}/money-coach-app/main/docs/screenshots`;
const press = `${raw}/cuny-perks/main/public/press`;

const projects: Project[] = [
  {
    name: "Money Coach",
    headline: "One number: what I can safely spend.",
    problem: "I wanted to see where my money was going.",
    built:
      "A phone-first budgeting app that imports my bank data, sorts my spending with Claude and warns me before a bill is due. I keep adding to it as I find new ways it can save me money.",
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Claude API, Plaid, Resend, Vitest, GitHub Actions, Vercel",
    result: "I use it for my own money. The public copy runs lint, typecheck, build and tests on every push.",
    repo: site.repoUrl,
    links: [{ label: "View repo", href: site.repoUrl }],
    video: site.demoVideo,
    poster: site.demoPoster,
    scene: "bg-black text-white [--cast:#1a5a40]",
    caption: "Sample data.",
    shots: [
      { src: `${coach}/calendar.png`, fallback: "/shots/calendar.webp", alt: "Money Coach calendar of bills and paydays", ...phone },
      { src: `${coach}/credit-goals.png`, fallback: "/shots/credit-goals.webp", alt: "Money Coach credit goals screen", ...phone },
      { src: `${coach}/import.png`, fallback: "/shots/import.webp", alt: "Money Coach import screen with a statement preview", ...phone },
    ],
    how: [
      {
        title: "The paycheck that counted twice",
        body: "I logged a paycheck by hand with an estimated take-home, then imported my bank statement. The real deposit showed up as a second paycheck, because the two amounts were not equal. Now a payroll deposit within 3 days of a logged paycheck counts as the same money, and the real amount replaces my estimate.",
      },
      {
        title: "Screenshots that update themselves",
        body: "On every push to main that changes more than the docs folder, a GitHub Actions workflow runs the app on a local database filled with sample data, takes new screenshots and records the demo video. It commits them only if a screenshot changed, because the video is re-encoded on every run.",
      },
      {
        title: "Keeping each user's data private",
        body: "Money Coach holds bank data, so one user must never see another's. I turned on Row Level Security for every table, which makes the database check who owns each row. Then I wrote a test that creates two users and checks that the second cannot read, change, delete or forge the first one's rows. It refuses to run against anything but a local database.",
      },
    ],
  },
  {
    name: "Already Yours",
    headline: "A $149 finance course, free on some CUNY campuses.",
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
    scene: "bg-mist text-ink [--cast:#ffe7b3]",
    caption: "",
    shots: [
      { src: `${press}/home-390.png`, fallback: "/shots/cuny-home.webp", alt: "Already Yours home page with search and categories", ...web },
      { src: `${press}/bmcc-list-390.png`, fallback: "/shots/cuny-bmcc.webp", alt: "Already Yours list filtered to Borough of Manhattan Community College", ...web },
    ],
    how: [
      {
        title: "The filter that hid free food",
        body: "When I picked BMCC in the college filter, the list dropped from 62 perks to 39. It was hiding five food pantries at other campuses that any CUNY student can use. I changed the filter so it hides only perks limited to a different college, and I added a test that fails if those pantries disappear again.",
      },
    ],
  },
];

const h4 = "text-xl font-semibold tracking-tight";

export default async function Projects() {
  const updated = await Promise.all(projects.map((p) => lastCommit(p.repo)));
  return (
    <div id="projects">
      {projects.map((p, i) => (
        <article key={p.name}>
          <div className={`scene ${p.scene}`}>
            <div className="wrap text-center">
              <h2 className="text-2xl font-semibold tracking-tight">{p.name}</h2>
              <p className="big mx-auto mt-4 max-w-[17ch]">{p.headline}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {p.links.map((l, n) => (
                  <a key={l.href} href={l.href} className={`pill ${n ? "border border-current" : i ? "bg-ink text-white" : "bg-white text-ink"}`}>{l.label}</a>
                ))}
              </div>
            </div>
            <div className="phones -mb-28 sm:-mb-40">
              <Phone shot={p.shots[0]} className={p.video ? "side mt-28" : ""} />
              {p.video && (
                <div className="phone rise">
                  <DemoVideo src={p.video} fallback={site.demoFallback} poster={p.poster} title={`${p.name} demo video`} />
                </div>
              )}
              <Phone shot={p.shots[1]} className={`side mt-28 ${p.video ? "" : "bg-[#f1f3f6] pt-5 [&_img]:rounded-none"}`} />
            </div>
          </div>
          <div className="wrap py-16 sm:py-24">
            <div className="grid gap-x-16 gap-y-10 md:grid-cols-2">
              <div>
                <h3 className={h4}>Problem</h3>
                <p className="mt-2 max-w-[60ch] text-lg">{p.problem}</p>
              </div>
              <div>
                <h3 className={h4}>What I built</h3>
                <p className="mt-2 max-w-[60ch] text-lg">{p.built}</p>
              </div>
              <div>
                <h3 className={h4}>The hard part</h3>
                {p.how.map((s, n) => (
                  <details key={s.title} open={n === 0} className="border-b border-black/15 py-1">
                    <summary className="min-h-11 cursor-pointer content-center font-medium">{s.title}</summary>
                    <p className="max-w-[60ch] pb-4">{s.body}</p>
                  </details>
                ))}
              </div>
              <div>
                <h3 className={h4}>Result</h3>
                <p className="mt-2 max-w-[60ch] text-lg">{p.result}</p>
                <p className="mt-4 text-sm text-black/65">Built with {p.stack}. {p.caption}</p>
                <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-black/65">
                  Active project, updated {updated[i]}
                  <a href={`${p.repo}/actions/workflows/ci.yml`} className="inline-flex min-h-11 items-center">
                    <img src={`${p.repo}/actions/workflows/ci.yml/badge.svg`} alt={`${p.name} CI status`} height={20} className="h-5 w-auto" />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </article>
      ))}
      <p className="wrap pb-16 text-lg sm:pb-24">I build with Claude Code. I decide what to build, review the changes and test every screen.</p>
    </div>
  );
}
