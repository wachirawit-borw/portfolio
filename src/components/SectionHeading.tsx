import styles from "./Sections.module.css";

export default function SectionHeading({ title }: { title: string }) {
  return <h2 className={styles.heading}>{title}</h2>;
}
