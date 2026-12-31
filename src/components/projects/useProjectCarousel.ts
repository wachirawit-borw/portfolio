"use client";

import { useEffect, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";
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
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const { ref, inView } = useInView({
    threshold: 0.35,
    skip: !hasMultiple,
    fallbackInView: true,
  });

  const isRotating = hasMultiple && autoPlay && inView && pageVisible
    && !hovered && !keyboardFocus;

  // Respect reduced-motion preferences and avoid rotating in background tabs.
  useEffect(() => {
    if (!hasMultiple) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncVisibility = () => setPageVisible(!document.hidden);
    const syncMotion = () => { if (motion.matches) setAutoPlay(false); };
    syncVisibility();
    syncMotion();
    document.addEventListener("visibilitychange", syncVisibility);
    motion.addEventListener("change", syncMotion);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      motion.removeEventListener("change", syncMotion);
    };
  }, [hasMultiple]);

  // A single timer resets after a selection or a temporary pause.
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
    activeIndex,
    autoPlay,
    hasMultiple,
    isRotating,
    select,
    step,
    toggleAutoPlay: () => setAutoPlay(playing => !playing),
    panelProps: {
      ref,
      onPointerEnter: (event: PointerEvent<HTMLDivElement>) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") setHovered(true);
      },
      onPointerLeave: () => setHovered(false),
      onFocusCapture: (event: FocusEvent<HTMLDivElement>) => {
        if (event.target.matches(":focus-visible")) setKeyboardFocus(true);
      },
      onBlurCapture: (event: FocusEvent<HTMLDivElement>) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
      },
      onPointerDown: () => setKeyboardFocus(false),
      onKeyDown: handleKeyDown,
    },
  };
}
