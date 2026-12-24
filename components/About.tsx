import { site } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="wrap"><div className="shelf">
      <h2>About</h2>
      <div className="mt-3">
        <div className="flex flex-col gap-4">
          {site.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </div></section>
  );
}
