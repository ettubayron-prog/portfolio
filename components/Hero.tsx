import { site } from "@/lib/site";

const btn = "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-medium";

export default function Hero() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-8 pt-4">
      <h1 className="text-5xl font-bold leading-tight text-navy sm:text-6xl">{site.name}</h1>
      <p className="mt-3 text-lg text-navy/80 sm:text-xl">{site.tagline}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={site.resume} className={`${btn} bg-navy text-white`}>Resume (PDF)</a>
        <a href={site.github} className={`${btn} border-2 border-navy text-navy`}>GitHub</a>
      </div>
    </section>
  );
}
