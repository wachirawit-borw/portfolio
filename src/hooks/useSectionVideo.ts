import { useEffect, useRef, useState } from "react";

export function useSectionVideo() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let visible = false;
    const sync = () => {
      if (!visible || document.hidden) {
        video.pause();
      } else if (video.paused) {
        video.muted = true;
        void video.play().catch(() => {});
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      sync();
    }, { threshold: 0.01, rootMargin: "0px" });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    video.addEventListener("loadeddata", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.removeEventListener("loadeddata", sync);
      video.pause();
    };
  }, []);

  return { sectionRef, videoRef, isVideoLoaded, handleVideoLoad: () => setIsVideoLoaded(true) };
}
