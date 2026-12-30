"use client";
import { useEffect, useRef, useState } from "react";

type Scene = "hero" | "about" | "exp" | "skills";

export default function Background({ name }: { name: Scene }) {
  const ref = useRef<HTMLVideoElement>(null);
  const override = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const sync = () => {
      const enabled = override.current ?? !reduced.matches;
      if (!visible || document.hidden || !enabled) {
        video.pause();
        return;
      }
      video.muted = true;
      if (video.paused) void video.play().catch(() => {
        // A browser may require a user gesture. Keep the poster and play button.
        if (video.paused) setPlaying(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      sync();
    }, { rootMargin: "-2px 0px", threshold: 0.01 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [name]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    override.current = video.paused;
    if (!video.paused) return video.pause();
    video.muted = true;
    void video.play().catch(() => setPlaying(false));
  }

  const label = playing ? "Pause background video" : "Play background video";
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 bg-slate-900 pointer-events-none">
        <video ref={ref} src={`/videos/${name}-bg.webm`} loop muted playsInline
          preload="none" poster={`/pictures/${name}-bg.webp`}
          onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className={`absolute inset-0 ${name === "about" ? "bg-black/40" : name === "exp" ? "bg-black/50" : "bg-black/60"}`} />
      </div>
      {!failed && <button type="button" onClick={toggle} aria-label={label} title={label}
        className="absolute z-30 right-4 bottom-3 rounded-full w-10 h-10 grid place-items-center bg-black/40 text-white hover:bg-black/75 focus-visible:ring-2 focus-visible:ring-white">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d={playing ? "M5 4h5v16H5zM14 4h5v16h-5z" : "M6 3l15 9-15 9z"} />
        </svg>
      </button>}
    </>
  );
}
