import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="bg-mist">
      <div className="wrap py-24 sm:py-36">
        <h2 className="statement max-w-[16ch]">{site.aboutTitle}</h2>
        <div className="mt-10 grid max-w-[60ch] gap-5 text-xl leading-relaxed">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
