import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import AnimateOnScroll from "./AnimateOnScroll";
import { projects } from "./portfolioData";
import SectionHeading from "./SectionHeading";
import ProjectScene from "./projects/ProjectScene";
import styles from "./Sections.module.css";

export default function ProjectsSection() {
  const { galleryUrl, intro } = projects;

  return (
    <section id="projects" className={styles.section}>
      <ProjectScene />

      <AnimateOnScroll className={styles.about}>
        <SectionHeading title="Personal Projects" />
        <p className={styles.intro}>{intro}</p>
        <Link className={styles.cta} href={galleryUrl} prefetch={false}>
          Explore my work <FiArrowRight aria-hidden />
        </Link>
      </AnimateOnScroll>
    </section>
  );
}
