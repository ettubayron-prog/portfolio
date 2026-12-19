import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-3xl px-5 py-6">
      <h2 className="text-xl font-bold text-navy">About</h2>
      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
        <img src={site.photo} alt="Bayron Cruz" width={645} height={800} loading="lazy" className="h-auto w-40 rounded-lg" />
        <p>{site.about}</p>
      </div>
    </section>
  );
}
