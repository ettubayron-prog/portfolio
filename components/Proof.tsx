import { site } from "@/lib/site";

// Order matters: the scholarship comes first and sets the frame for the rest.
export default function Proof() {
  return (
    <section className="wrap py-24 sm:py-36">
      <p className="statement max-w-[19ch]">
        {site.stats.map((s) => (
          <span key={s.label} className="block">
            <span className="text-navy">{s.value}</span> {s.label}
          </span>
        ))}
      </p>
    </section>
  );
}
