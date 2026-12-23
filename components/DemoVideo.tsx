// Renders nothing until a video is set in lib/site.ts.
// Accepts an MP4 path (/demo.mp4) or a Loom share link.
export default function DemoVideo({ src, fallback, title, poster, posterFallback }: { src: string; fallback?: string; title: string; poster?: string; posterFallback?: string }) {
  if (!src) return null;
  const box = "mt-3 w-full rounded-md border border-navy/10";
  return src.includes("loom.com") ? (
    <iframe src={src.replace("/share/", "/embed/")} title={title} allowFullScreen loading="lazy" className={`${box} aspect-video`} />
  ) : (
    <figure className="mt-3">
      <video poster={poster} controls playsInline muted preload="none" aria-label={title}
        // Shows through only if the remote poster fails to load
        style={posterFallback ? { background: `url(${posterFallback}) center / contain no-repeat` } : undefined}
        className="mx-auto block aspect-[390/844] h-[60vh] max-h-[560px] w-auto rounded-md border border-navy/10"
      >
        {/* The browser moves to the next source if one fails to load */}
        <source src={src} type="video/mp4" />
        {fallback && <source src={fallback} type="video/mp4" />}
      </video>
      <figcaption className="mt-1 text-center text-sm text-navy/70">Short demo, sample data</figcaption>
    </figure>
  );
}
