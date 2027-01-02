"use client";
import styles from "./Home.module.css";
import Image from "next/image";
import { useEffect, useState } from "react";
import { TypeAnimation } from 'react-type-animation';
import { useSectionVideo } from "@/hooks/useSectionVideo";
import AnimateOnScroll from '@/components/AnimateOnScroll';

export default function Hero() {
    const [canPlayVideo, setCanPlayVideo] = useState(false);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);
    const { videoRef } = useSectionVideo(canPlayVideo);

    useEffect(() => {
        const vid = document.createElement("video");
        const support = vid.canPlayType("video/webm");
        if (support === "probably" || support === "maybe") {
            setCanPlayVideo(true);
        }
    }, []);

    const handleVideoLoad = () => {
        setIsVideoLoaded(true);
    };

    return (
        <section id="home" className={styles.home}>
            <div className={styles.scene} aria-hidden="true">
                {canPlayVideo ? (
                    <video
                        ref={videoRef}
                        src="/videos/hero-bg.webm"
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="auto"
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
                            height: '100%',
                        }}
                    />
                ) : (
                    <Image
                        src="/pictures/hero-image.webp"
                        alt="Hero Background"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                        style={{
                            objectFit: 'cover',

                        }}
                    />
                )}
            </div>

            <div className={styles.copy}>
                <AnimateOnScroll>
                    <h1 className={styles.name}>Wachirawit<br />Borwonsuk</h1>
                    <div className={styles.role}>
                        <TypeAnimation
                            sequence={[
                                'Content Quality Assurance', 2000,
                                'AI Response Evaluation', 2000,
                                'Ad Quality Review', 2000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                        />
                    </div>
                    <p className={styles.summary}>
                        Experienced in digital content quality assurance and AI evaluation in Thai and English.
                    </p>
                </AnimateOnScroll>
            </div>
        </section>
    );
}
