"use client";

import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";
import { useInView } from "react-intersection-observer";
import { projectsSection } from "./projectsData";

export function wrapIndex(index: number, count: number) {
  return count > 0 ? ((index % count) + count) % count : 0;
}

export function useProjectCarousel(count: number) {
  const hasMultiple = count > 1;
  const [index, setIndex] = useState(0);
  const activeIndex = wrapIndex(index, count);
  const [autoPlay, setAutoPlay] = useState(true);
  const { ref: sectionRef, inView: started } = useInView({
    threshold: 0.01,
    triggerOnce: true,
    fallbackInView: true,
  });
  const isRotating = started && hasMultiple && autoPlay;

  // Start a fresh delay after changing cards or pressing Play.
  useEffect(() => {
    if (!isRotating) return;
    const timeout = window.setTimeout(
      () => setIndex(current => wrapIndex(current + 1, count)),
      projectsSection.autoDelayMs
    );
    return () => window.clearTimeout(timeout);
  }, [isRotating, count, activeIndex]);

  const select = (nextIndex: number) => setIndex(wrapIndex(nextIndex, count));
  const step = (direction: number) => setIndex(current => wrapIndex(current + direction, count));

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple || event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case "ArrowLeft": step(-1); break;
      case "ArrowRight": step(1); break;
      case "Home": select(0); break;
      case "End": select(count - 1); break;
      default: return;
    }
    event.preventDefault();
  }

  return {
    sectionRef,
    started,
    activeIndex,
    autoPlay,
    hasMultiple,
    isRotating,
    select,
    step,
    toggleAutoPlay: () => setAutoPlay(playing => !playing),
    panelProps: { onKeyDown: handleKeyDown },
  };
}
