"use client";

import { useSectionVideo } from "@/hooks/useSectionVideo";
import sectionStyles from "../Sections.module.css";
import styles from "./ProjectScene.module.css";

export default function ProjectScene() {
  const { sectionRef, videoRef } = useSectionVideo();

  return (
    <figure
      ref={sectionRef}
      aria-hidden="true"
      className={`${sectionStyles.scene} ${styles.scene}`}
    >
      <video
        ref={videoRef}
        src="/videos/projects-bg.webm"
        poster="/pictures/projects-bg.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={event => {
          console.warn(
            "Projects background video failed:",
            event.currentTarget.error?.code,
            event.currentTarget.currentSrc
          );
        }}
      />
    </figure>
  );
}
