"use client";
import Image from "next/image";
import AnimateOnScroll from '@/components/AnimateOnScroll';

import { useSectionVideo } from "@/hooks/useSectionVideo";
import styles from "./Sections.module.css";
import SectionHeading from "./SectionHeading";
import { about } from "./portfolioData";

export default function About() {
  const { sectionRef, videoRef } = useSectionVideo();

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div aria-hidden="true" className={styles.scene}>
        <video
          ref={videoRef}
          src="/videos/about-bg.webm"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>
      <div className={`${styles.about} ${styles.aboutContent}`}>
        <AnimateOnScroll>
          <div className={styles.profile}>
            <Image src={about.photo} alt={about.name} width={120} height={120} className={styles.portrait} />
            <div>
              <SectionHeading title="About Me" />
            </div>
          </div>
          <div className={styles.bio}>
            {about.paragraphs.map(text => (
              <p
                key={text}
              >
                {text}
              </p>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
