"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, UIEvent } from "react";
import AnimateOnScroll from "./AnimateOnScroll";
import type { PortfolioProject } from "./projects/projectsData";
import styles from "./projects/Project.module.css";

import { portfolioProjects } from "./projects/projectsData";

const projects: PortfolioProject[] = portfolioProjects;
const title = "Personal Projects";
const intro = "A collection of personal projects showcasing my technical skills and interest in web development with a focus on responsive design and user experience.";

function Arrow({ direction }: { direction: "left" | "right" | "external" }) {
  const path = direction === "left"
    ? "M19 12H5m7-7-7 7 7 7"
    : direction === "right"
      ? "M5 12h14m-7-7 7 7-7 7"
      : "M7 17 17 7M7 7h10v10";

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  );
}

export default function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const targetRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = projects.length;
  const hasMultiple = count > 1;
  const selectedProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !hasMultiple || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const index = targetRef.current ?? activeRef.current;
      track.scrollTo({ left: index * track.clientWidth, behavior: "instant" });
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [hasMultiple]);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    if (!track.clientWidth) return;
    const next = Math.max(0, Math.min(count - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (targetRef.current === next) targetRef.current = null;
    if (activeRef.current !== next) {
      activeRef.current = next;
      setActiveIndex(next);
    }
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track || index < 0 || index >= count) return;
    targetRef.current = index;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple || event.target !== event.currentTarget) return;
    const current = targetRef.current ?? activeRef.current;
    const destinations: Record<string, number> = {
      ArrowLeft: current - 1,
      ArrowRight: current + 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key in destinations) {
      event.preventDefault();
      goTo(destinations[event.key]);
    }
  }

  if (!selectedProject) return null;

  return (
    <section id="projects" className={styles.section} aria-label={title}>
      <AnimateOnScroll className={styles.wrapper}>
      <div className={styles.layout}>
      <header className={styles.copy}>
        <h2 className={styles.heading}>{title}</h2>
        <p className={styles.intro}>{intro}</p>
      </header>

      <div className={styles.projectPanel}>
      <div
        className={styles.gallery}
        role={hasMultiple ? "region" : undefined}
        aria-roledescription={hasMultiple ? "carousel" : undefined}
        aria-label={hasMultiple ? "Portfolio projects" : undefined}
      >
        <div className={styles.frame}>
          <div
            ref={trackRef}
            className={`${styles.track} ${hasMultiple ? styles.multiple : ""}`}
            onScroll={hasMultiple ? handleScroll : undefined}
            onPointerDown={() => { targetRef.current = null; }}
            onKeyDown={hasMultiple ? handleKeyDown : undefined}
            tabIndex={hasMultiple ? 0 : undefined}
            role={hasMultiple ? "group" : undefined}
            aria-label={hasMultiple ? "Browse projects. Use left and right arrow keys." : undefined}
          >
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={styles.slide}
                role={hasMultiple ? "group" : undefined}
                aria-roledescription={hasMultiple ? "slide" : undefined}
                aria-label={hasMultiple ? `${index + 1} of ${count}: ${project.title}` : undefined}
                aria-hidden={hasMultiple && index !== activeIndex ? true : undefined}
              >
                {project.image ? (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="(max-width: 850px) 88vw, (max-aspect-ratio: 6/5) 88vw, (max-width: 1440px) 52vw, 760px"
                    loading="lazy"
                    draggable={false}
                  />
                ) : (
                  <div className={styles.noPreview}>{project.title}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {hasMultiple && (
          <div className={styles.controls}>
            <div className={styles.pagination} aria-label="Choose a project">
              {projects.map((project, index) => (
                <button
                  type="button"
                  key={project.id}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  className={index === activeIndex ? styles.activeDot : undefined}
                  onClick={() => goTo(index)}
                >
                  <span />
                </button>
              ))}
            </div>
            <div className={styles.navigation}>
              <span className={styles.counter} aria-live="polite">
                {activeIndex + 1} / {count}
              </span>
              <button type="button" onClick={() => goTo((targetRef.current ?? activeRef.current) - 1)} disabled={activeIndex === 0} aria-label="Previous project">
                <Arrow direction="left" />
              </button>
              <button type="button" onClick={() => goTo((targetRef.current ?? activeRef.current) + 1)} disabled={activeIndex === count - 1} aria-label="Next project">
                <Arrow direction="right" />
              </button>
            </div>
          </div>
        )}
      </div>

      <article className={styles.details} aria-live={hasMultiple ? "polite" : "off"}>
        <div className={styles.meta}>
          <span>{selectedProject.category}</span>
          {selectedProject.year && <><span aria-hidden="true">·</span><span>{selectedProject.year}</span></>}
        </div>
        <h3>{selectedProject.title}</h3>
        <p className={styles.description}>{selectedProject.description}</p>
        {(selectedProject.liveUrl || selectedProject.sourceUrl) && (
          <div className={styles.actions}>
            {selectedProject.liveUrl && (
              <a className={styles.primary} href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View project: ${selectedProject.title} (opens in a new tab)`}>
                View project <Arrow direction="external" />
              </a>
            )}
            {selectedProject.sourceUrl && (
              <a className={selectedProject.liveUrl ? styles.secondary : styles.primary} href={selectedProject.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${selectedProject.title} (opens in a new tab)`}>
                Source code <Arrow direction="external" />
              </a>
            )}
          </div>
        )}
      </article>
      </div>
    </div>
    </AnimateOnScroll>
    </section>
  );
}
