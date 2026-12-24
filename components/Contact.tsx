import { site } from "@/lib/site";

const link = "inline-flex min-h-11 items-center underline underline-offset-4";

export default function Contact() {
  return (
    <section id="contact" className="studio mt-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_50%_115%,#8b8f97,#3a3c41_40%,transparent)]" aria-hidden />
      <div className="wrap py-24 sm:py-36">
        <h2 className="sr-only">Contact</h2>
        <p className="statement max-w-[20ch]">{site.closing}</p>
        <a href={`mailto:${site.email}`} className="pill mt-10 bg-white text-studio">Email me</a>
        <ul className="mt-8 flex flex-wrap gap-x-8 text-white/85">
          <li><a href={`mailto:${site.email}`} className={link}>{site.email}</a></li>
          <li><a href={site.linkedin} className={link}>LinkedIn</a></li>
          <li><a href={site.resume} className={link}>Resume (PDF)</a></li>
        </ul>
      </div>
    </section>
  );
}
