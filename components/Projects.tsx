import { lastCommit } from "@/lib/lastCommit";
import { site } from "@/lib/site";
import DemoVideo from "./DemoVideo";
import Phone, { type Shot } from "./Phone";

type Project = {
  name: string;
  // The outcome, in one line. Read before anything else on the card.
  headline: string;
  // The normal price, shown crossed out above the headline.
  was?: string;
  problem: string;
  built: string;
  tools: string;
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
const press = `${raw}/already-yours/main/public/press`;

const projects: Project[] = [
  {
    name: "Money Coach",
    headline: "One number: what I can safely spend.",
    problem: "I also wanted to catch ways to save, like a student discount on a subscription I already pay for.",
    built:
      "I wanted to see where my money was going. That was the whole idea. Then more ideas came, and now the app imports my bank data, sorts my spending and warns me before a bill is due.",
    tools: "Next.js, TypeScript, Supabase, Plaid, Claude API",
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, Supabase, Claude API, Plaid, Resend, Vitest, GitHub Actions, Vercel",
    result: "I use it for my own money. The public copy runs lint, typecheck, build and tests on every push.",
    repo: site.repoUrl,
    links: [
      { label: "Try the demo", href: site.coachDemoUrl },
      { label: "View repo", href: site.repoUrl },
    ],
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
    was: "$672 a year.",
    headline: "$0 with your CUNY\u00a0ID.",
    problem: "Bloomberg Market Concepts asked me for $149. City College and Lehman students can take it free on the terminals at their campus. The information was buried in pages most students never read.",
    built: "A free, searchable guide to what a CUNY ID already gets you. Pick your college and see the perks you can use.",
    tools: "Next.js, TypeScript, Tailwind CSS, Vitest",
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
              <p className={`big mx-auto mt-4 ${p.was ? "" : "max-w-[17ch]"}`}>
                {p.was && (
                  <span className="block text-quiet">
                    <span className="sr-only">Normally </span>
                    <s className="decoration-[0.06em]">{p.was}</s>{" "}
                  </span>
                )}
                {p.headline}
              </p>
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
                  <DemoVideo src={p.video} poster={p.poster} title={`${p.name} demo video`} />
                </div>
              )}
              <Phone shot={p.shots[1]} className={`side mt-28 ${p.video ? "" : "bg-white pt-5 [&_img]:rounded-none"}`} />
            </div>
          </div>
          <div className="wrap py-16 sm:py-24">
            <p className="mx-auto max-w-[52ch] text-center text-xl leading-relaxed text-pretty">{p.built}</p>
            <p className="mt-4 text-center text-sm text-balance text-black/65">{p.tools}</p>
            <details className="story mt-8">
              <summary className="pill mx-auto w-fit cursor-pointer border border-current">
                The story behind it<span className="sr-only">: {p.name}</span>
              </summary>
              <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
                <div>
                  <h3 className={h4}>Problem</h3>
                  <p className="mt-2 max-w-[60ch] text-lg">{p.problem}</p>
                </div>
                <div>
                  <h3 className={h4}>Result</h3>
                  <p className="mt-2 max-w-[60ch] text-lg">{p.result}</p>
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
                  <h3 className={h4}>Built with</h3>
                  <p className="mt-2 max-w-[60ch]">{p.stack}. {p.caption}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-3 text-sm text-black/65">
                    Active project, updated {updated[i]}
                    <a href={`${p.repo}/actions/workflows/ci.yml`} className="inline-flex min-h-11 items-center">
                      <img src={`${p.repo}/actions/workflows/ci.yml/badge.svg`} alt={`${p.name} CI status`} height={20} className="h-5 w-auto" />
                    </a>
                  </p>
                </div>
              </div>
            </details>
          </div>
        </article>
      ))}
      <p className="wrap pb-16 text-center text-lg text-balance sm:pb-24">I build with Claude Code. I decide what to build, review the changes and test every screen.</p>
    </div>
  );
}
