import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-3xl border-t border-navy/10 px-5 py-10 sm:py-14">
      <h2 className="font-serif text-3xl font-semibold text-navy">About</h2>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
        <img src={site.photo} alt="Bayron Cruz" width={645} height={800} loading="lazy" className="h-auto w-40 rounded-lg" />
        <div className="flex flex-col gap-4">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
