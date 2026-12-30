import type { Shot } from "@/components/Phone";
import { site } from "./site";

export type Project = {
  slug: string;
  name: string;
  // Search result and link preview text of the project page.
  description: string;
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
  decision: Story;
  wrong: Story;
  next: string;
  more?: Story[];
};

type Story = { title: string; body: string };

const phone = { width: 780, height: 1688 };
const web = { width: 390, height: 844 };
const raw = "https://raw.githubusercontent.com/ettubayron-prog";
const coach = `${raw}/money-coach-app/main/docs/screenshots`;
const press = `${raw}/already-yours/main/public/press`;

export const projects: Project[] = [
  {
    slug: "money-coach",
    name: "Money Coach",
    description: "A budgeting app I built for my own money, with a demo anyone can open.",
    headline: "One number: what I can safely spend.",
    problem: "I wanted to see where my money was going. I also wanted to catch ways to save, like a student discount on a subscription I already pay for.",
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
    decision: {
      title: "A demo with nothing real behind it",
      body: "I wanted anyone to try the app without an account. The demo is the real app, built with every outside service swapped for a stand-in, so it has no database and no keys. The build fails if a key is present.\n\nWhat I gave up: fixed rules sort the spending instead of Claude, bank sync, email and PDF import are off, and a visitor's changes are kept in a small cookie and dropped by the next day. A second version that ran only in the browser would have meant building every screen twice.",
    },
    wrong: {
      title: "The paycheck that counted twice",
      body: "I logged a paycheck by hand with an estimated take-home, then imported my bank statement. The real deposit showed up as a second paycheck, because the two amounts were not equal. Now a payroll deposit within 3 days of a logged paycheck counts as the same money, and the real amount replaces my estimate.",
    },
    next: "I want other people to try the demo and give me an outside opinion before I decide what to change.",
    more: [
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
    slug: "already-yours",
    name: "Already Yours",
    description: "A free guide to what a CUNY ID already gets you, and what it takes to keep it.",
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
      { src: `${press}/home-390.png`, fallback: "/shots/cuny-home.webp", alt: "Already Yours home page: $672 a year, $0 with your CUNY ID", ...web },
      { src: `${press}/bmcc-list-390.png`, fallback: "/shots/cuny-bmcc.webp", alt: "Already Yours list filtered to Borough of Manhattan Community College", ...web },
    ],
    decision: {
      title: "What it takes to keep a perk",
      body: "Pages said what you could get, but not what you must do to keep it. I noticed it on the ASAP OMNY card. The guide now lists what you have to do to keep it, next to what you get and how to claim it.\n\nWhat I gave up: one of my first rules. When I started planning the site, I wanted to fight huge paragraphs with the information buried in thousands of boring sentences. Explaining things meant breaking that rule.",
    },
    wrong: {
      title: "The filter that hid free food",
      body: "When I picked BMCC in the college filter, much of the list disappeared. It was hiding food pantries at other campuses that any CUNY student can use. I changed the filter so it hides only perks limited to a different college, and I added a test that fails if those pantries disappear again.",
    },
    next: "I want other people to try it and give me an outside opinion. I also want to make it easier on the eye and easier to understand.",
  },
];

