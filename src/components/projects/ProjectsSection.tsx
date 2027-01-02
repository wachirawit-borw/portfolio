"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import clsx from "clsx";
import AnimateOnScroll from "../AnimateOnScroll";
import { portfolioProjects, projectsSection, type PortfolioProject } from "./projectsData";
import { useProjectCarousel, wrapIndex } from "./useProjectCarousel";
import styles from "./Project.module.css";

function Icon({ name }: { name: "left" | "right" | "external" | "pause" | "play" }) {
  const paths = {
    left: "M19 12H5m7-7-7 7 7 7",
    right: "M5 12h14m-7-7 7 7-7 7",
    external: "M7 17 17 7M7 7h10v10",
    pause: "M9 5v14M15 5v14",
    play: "M8 5l12 7-12 7V5Z",
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

function ProjectPreview({ project }: { project: PortfolioProject }) {
  return (
    <div className={styles.preview}>
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes="(max-width: 850px) 88vw, (max-aspect-ratio: 6/5) 88vw, (max-width: 1440px) 49vw, 720px"
          loading="lazy"
          draggable={false}
        />
      ) : (
        <span className={styles.noPreview}>{project.title}</span>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const { id, title, intro, maxVisibleCards } = projectsSection;
  const count = portfolioProjects.length;
  const carousel = useProjectCarousel(count);
  const { sectionRef, started, activeIndex, hasMultiple, isRotating, autoPlay, select, step, toggleAutoPlay, panelProps } = carousel;
  const selectedProject = portfolioProjects[activeIndex];
  const layers = Math.max(0, Math.min(count, maxVisibleCards) - 1);

  if (!selectedProject) return null;

  return (
    <section ref={sectionRef} id={id} className={styles.section} aria-label={title}>
      <AnimateOnScroll className={styles.wrapper}>
        <div className={styles.layout}>
          <header className={styles.copy}>
            <h2 className={styles.heading}>{title}</h2>
            <p className={styles.intro}>{intro}</p>
          </header>

          <div
            className={styles.projectPanel}
            role={hasMultiple ? "region" : undefined}
            aria-roledescription={hasMultiple ? "carousel" : undefined}
            aria-label={hasMultiple ? "Portfolio projects" : undefined}
            {...(hasMultiple ? panelProps : {})}
          >
            <div className={styles.gallery}>
              {!hasMultiple ? (
                <div className={styles.frame}>
                  {started ? <ProjectPreview project={selectedProject} /> : <div className={styles.preview} />}
                </div>
              ) : (
                <>
                  <div className={styles.deck} style={{ "--layers": layers } as CSSProperties}>
                    {portfolioProjects.map((project, index) => {
                      const depth = wrapIndex(index - activeIndex, count);
                      const hidden = depth > layers;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          className={clsx(styles.frame, styles.deckCard, { [styles.frontCard]: depth === 0, [styles.hiddenCard]: hidden })}
                          style={{ "--depth": Math.min(depth, layers + 1), zIndex: maxVisibleCards - Math.min(depth, maxVisibleCards) } as CSSProperties}
                          aria-label={`Show project: ${project.title}`}
                          aria-pressed={depth === 0}
                          aria-hidden={hidden || undefined}
                          tabIndex={hidden ? -1 : 0}
                          onClick={() => select(index)}
                        >
                          {!hidden && (started ? <ProjectPreview project={project} /> : <div className={styles.preview} />)}
                        </button>
                      );
                    })}
                  </div>
                  <div className={styles.controls}>
                    <div className={styles.pagination} aria-label="Choose a project">
                      {portfolioProjects.map((project, index) => (
                        <button
                          type="button"
                          key={project.id}
                          aria-label={`Go to ${project.title}`}
                          aria-current={index === activeIndex ? "true" : undefined}
                          className={index === activeIndex ? styles.activeDot : undefined}
                          onClick={() => select(index)}
                        >
                          <span />
                        </button>
                      ))}
                    </div>
                    <div className={styles.navigation}>
                      <button type="button" onClick={toggleAutoPlay} aria-label={autoPlay ? "Pause automatic rotation" : "Play automatic rotation"} title={autoPlay ? "Pause autoplay" : "Play autoplay"}>
                        <Icon name={autoPlay ? "pause" : "play"} />
                      </button>
                      <button type="button" onClick={() => step(-1)} aria-label="Previous project"><Icon name="left" /></button>
                      <span className={styles.counter} aria-live={isRotating ? "off" : "polite"}>{activeIndex + 1} / {count}</span>
                      <button type="button" onClick={() => step(1)} aria-label="Next project"><Icon name="right" /></button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <article className={styles.details} aria-live={hasMultiple && !isRotating ? "polite" : "off"} aria-atomic="true">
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
                      View project <Icon name="external" />
                    </a>
                  )}
                  {selectedProject.sourceUrl && (
                    <a className={selectedProject.liveUrl ? styles.secondary : styles.primary} href={selectedProject.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code: ${selectedProject.title} (opens in a new tab)`}>
                      Source code <Icon name="external" />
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
