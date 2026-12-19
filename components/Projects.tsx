import { site } from "@/lib/site";

const shots = [
  { src: "/shots/home.webp", alt: "Money Coach home screen showing safe to spend and budgets" },
  { src: "/shots/credit-goals.webp", alt: "Money Coach credit goals screen" },
  { src: "/shots/import.webp", alt: "Money Coach import screen with a statement preview" },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-3xl px-5 py-6">
      <h2 className="text-xl font-bold text-navy">Projects</h2>
      <article className="mt-3 rounded-lg border border-navy/20 bg-white p-4">
        <h3 className="text-lg font-semibold text-navy">Money Coach</h3>
        <p className="mt-2">
          A phone-first budgeting app that imports bank data, sorts spending with Claude and emails
          you before a bill is due. I built it to see where my money goes and to catch savings, like
          a student discount on a subscription I already pay for. It is a single-user app.
        </p>
        <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
          {shots.map((s) => (
            <li key={s.src}>
              <figure>
                <img src={s.src} alt={s.alt} width={750} height={1624} loading="lazy" className="h-auto w-full rounded-md border border-navy/10" />
                <figcaption className="mt-1 text-xs text-navy/70">demo data</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href={site.repoUrl} className="mt-4 inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4">
          View repo
        </a>
      </article>
    </section>
  );
}
