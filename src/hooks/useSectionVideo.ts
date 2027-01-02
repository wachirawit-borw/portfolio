import { useEffect, useRef } from "react";

export function useSectionVideo(enabled = true) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!enabled || !video) return;

    let visible = false;
    let disposed = false;
    let retried = false;
    let timer: number | undefined;

    // Native autoplay starts playback. Only recover if the browser suspended it.
    function resume() {
      if (!video || disposed || !visible || document.hidden || !video.paused || video.error) return;
      video.muted = true;
      void video.play().catch((error: unknown) => {
        if (disposed || !visible || document.hidden) return;
        if (error instanceof DOMException && error.name === "AbortError") {
          retryOnce();
        } else {
          console.warn("Background video playback failed", video.currentSrc, error);
        }
      });
    }

    function retryOnce() {
      if (disposed || retried || !visible || document.hidden) return;
      retried = true;
      timer = window.setTimeout(resume, 150);
    }

    function refresh() {
      window.clearTimeout(timer);
      retried = false;
      resume();
    }

    const observer = new IntersectionObserver((entries) => {
      // Fast scrolling can queue both exit and re-entry in the same batch.
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      refresh();
    }, { threshold: 0.01 });
    observer.observe(video);
    video.addEventListener("pause", retryOnce);
    video.addEventListener("canplay", resume);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);

    return () => {
      disposed = true;
      window.clearTimeout(timer);
      observer.disconnect();
      video.removeEventListener("pause", retryOnce);
      video.removeEventListener("canplay", resume);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [enabled]);

  return { videoRef };
}
