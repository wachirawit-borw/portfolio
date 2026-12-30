"use client";

import { useSectionVideo } from "@/hooks/useSectionVideo";
import AnimateOnScroll from "./AnimateOnScroll";
import SectionHeading from "./SectionHeading";
import { experience } from "./portfolioData";
import styles from "./Sections.module.css";

export default function ExperienceSection() {
  const { sectionRef, videoRef } = useSectionVideo();

  return (
    <section id="experience" ref={sectionRef} className={`${styles.section} ${styles.experience}`}>
      <video
        aria-hidden="true"
        ref={videoRef}
        src="/videos/exp-bg.webm"
        className={styles.backdrop}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <AnimateOnScroll className={styles.history}>
        <SectionHeading title="Experience" />
        <ol className={styles.timeline}>
          {experience.map(job => (
            <li key={job.company}>
              <div className={styles.job}>
                <h3>{job.company}</h3>
                <p className={styles.role}>{job.role}</p>
                <span>{job.dates}</span>
              </div>
              <p>{job.detail}</p>
            </li>
          ))}
        </ol>
      </AnimateOnScroll>
    </section>
  );
}
