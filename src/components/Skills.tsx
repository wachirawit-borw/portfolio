"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useSectionVideo } from "@/hooks/useSectionVideo";
import AnimateOnScroll from '@/components/AnimateOnScroll';

import styles from "./Sections.module.css";
import SectionHeading from "./SectionHeading";
import { skills } from "./portfolioData";

export default function SkillsWithVideoBackground() {
    const [canPlayVideo, setCanPlayVideo] = useState(false);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const { videoRef } = useSectionVideo(canPlayVideo);

    useEffect(() => {
        const video = document.createElement("video");
        const support = video.canPlayType("video/webm") || video.canPlayType("video/mp4");
        if (support === "probably" || support === "maybe") {
            setCanPlayVideo(true);
        }
    }, []);

    const handleVideoLoad = () => {
        setIsVideoLoaded(true);
    };

    return (
        <section id="skills" className={styles.section}>
      <div aria-hidden="true" className={styles.reverse}>
            {canPlayVideo ? (
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedData={handleVideoLoad}
                    onPlaying={handleVideoLoad}
                    onError={() => setCanPlayVideo(false)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                        isVideoLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{ 
                        minWidth: '100%', 
                        minHeight: '100%',
                        width: '100%',
                        height: '100%'
                    }}
                >
                    <source src="/videos/skills-bg.webm" type="video/webm" />
                    {/* เพิ่ม fallback สำหรับ browser ที่ไม่รองรับ webm */}
                    <source src="/videos/skills-bg.mp4" type="video/mp4" />
                </video>
            ) : (
                <Image
                    src="/pictures/hero-image.webp"
                    alt="Skills section fallback background"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
            )}

      </div>
      <div className={styles.panel}>
        <AnimateOnScroll>
          <SectionHeading title="Skills & Tools" />
          <div className={styles.skillGrid}>
            {skills.map(group => (
              <div className={styles.skill} key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
