// Renders nothing until a video is set in lib/site.ts.
// Accepts an MP4 path (/demo.mp4) or a Loom share link.
export default function DemoVideo({ src, title, poster }: { src: string; title: string; poster?: string }) {
  if (!src) return null;
  const box = "mt-3 w-full rounded-md border border-navy/10";
  return src.includes("loom.com") ? (
    <iframe src={src.replace("/share/", "/embed/")} title={title} allowFullScreen loading="lazy" className={`${box} aspect-video`} />
  ) : (
    <figure className="mt-3">
      <video src={src} poster={poster} controls playsInline muted preload="none" aria-label={title} className="mx-auto block h-[60vh] max-h-[560px] w-auto rounded-md border border-navy/10" />
      <figcaption className="mt-1 text-center text-sm text-navy/70">40-second demo from Dec 2026, sample data</figcaption>
    </figure>
  );
}
