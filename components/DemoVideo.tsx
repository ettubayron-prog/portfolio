// Renders nothing until a video is set in lib/site.ts.
// Accepts an MP4 path (/demo.mp4) or a Loom share link.
export default function DemoVideo({ src, title }: { src: string; title: string }) {
  if (!src) return null;
  const box = "mt-3 w-full rounded-md border border-navy/10";
  return src.includes("loom.com") ? (
    <iframe src={src.replace("/share/", "/embed/")} title={title} allowFullScreen loading="lazy" className={`${box} aspect-video`} />
  ) : (
    <video src={src} controls playsInline preload="metadata" aria-label={title} className={`${box} max-h-[70vh]`} />
  );
}
