"use client";

import { useEffect, useRef, useState } from "react";

type Props = { src: string; fallback?: string; title: string; poster?: string };

// Plays silently while it is on screen. The button stops it, and it never starts by itself with reduced motion.
export default function DemoVideo({ src, fallback, title, poster }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    stopped.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!stopped.current) v.play().catch(() => {});
    }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = video.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <>
      <video ref={video} poster={poster} playsInline muted loop preload="none" width={390} height={844} aria-label={title} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        {/* The browser moves to the next source if one fails to load */}
        <source src={src} type="video/mp4" />
        {fallback && <source src={fallback} type="video/mp4" />}
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? "Pause demo" : "Play demo"} className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full bg-black/70 text-white">
        <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
          <path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5v14l11-7z"} />
        </svg>
      </button>
    </>
  );
}
