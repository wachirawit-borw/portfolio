import { useEffect, useRef, useState } from "react";

// About and Experience share the same playback rules. Home and Skills manage their own.
export function useSectionVideo() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.paused) video.play().catch(error => console.warn("Play error:", error));
      } else if (!video.paused) {
        video.pause();
      }
    }, { threshold: 0.5, rootMargin: "0px 0px -10% 0px" });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return { sectionRef, videoRef, isVideoLoaded, handleVideoLoad: () => setIsVideoLoaded(true) };
}
