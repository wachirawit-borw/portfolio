import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { archiveProjects } from "./projectsData";
import styles from "./ProjectsArchive.module.css";

export default function ProjectsArchive() {
  return (
    <main className={styles.archive}>
      <header className={styles.header}>
        <Link href="/#home" prefetch={false} className={styles.brand}>ZURFRK<span>.</span></Link>
        <Link href="/#projects" prefetch={false} className={styles.back}>
          <FiArrowLeft aria-hidden /> Back to profile
        </Link>
      </header>

      <div className={styles.container}>
        <div className={styles.intro}>
          <h1>Project Archive.</h1>
          <p>A growing collection of personal web projects and ideas brought to life through technology.</p>
        </div>

        {archiveProjects.length > 0 ? (
          <section aria-label="Projects" className={styles.grid}>
            {archiveProjects.map(project => (
              <article className={styles.card} key={project.id}>
                {project.image && (
                  <div className={styles.media}>
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      sizes="(max-width: 879px) 88vw, 44vw"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className={styles.content}>
                  <div className={styles.meta}>
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  {(project.liveUrl || project.sourceUrl) && (
                    <div className={styles.links}>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.primary}>
                          View project <FiArrowUpRight aria-hidden />
                        </a>
                      )}
                      {project.sourceUrl && (
                        <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
                          <FiGithub aria-hidden /> Source code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </section>
        ) : (
          <p className={styles.empty}>Projects will be added here.</p>
        )}
      </div>
    </main>
  );
}
