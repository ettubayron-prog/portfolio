import { site } from "@/lib/site";
import Shots from "./Shots";
import HowIBuiltIt from "./HowIBuiltIt";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">Projects</h2>
      <article className="mt-3 rounded-lg border border-navy/20 bg-white p-4">
        <h3 className="font-serif text-2xl font-semibold text-navy">Money Coach</h3>
        <p className="mt-2">
          A phone-first budgeting app that imports bank data, sorts spending with Claude and emails
          you before a bill is due. I built it to see where my money goes and to catch savings, like
          a student discount on a subscription I already pay for. It is a single-user app.
        </p>
        <Shots />
        <HowIBuiltIt />
        <a href={site.repoUrl} className="mt-4 inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4">
          View repo
        </a>
      </article>
    </section>
  );
}
