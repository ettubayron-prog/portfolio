import { site } from "@/lib/site";

export default function Proof() {
  return (
    <section className="wrap py-24 sm:py-36">
      <p className="statement max-w-[19ch]">
        {site.stats.map((s) => (
          <span key={s.label} className="block">
            {s.value} <span className="text-quiet">{s.label}</span>
          </span>
        ))}
      </p>
    </section>
  );
}
