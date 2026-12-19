import { site } from "@/lib/site";

export default function Header() {
  return (
    <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
      <span className="font-semibold text-navy">{site.name}</span>
      <a href={site.resume} className="inline-flex min-h-11 items-center font-medium text-navy underline underline-offset-4">
        Resume
      </a>
    </header>
  );
}
