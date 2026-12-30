import { FiArrowUpRight, FiMail, FiLinkedin, FiGithub, FiMessageCircle, FiShoppingBag, FiZap, FiMonitor, FiTool, FiGlobe } from "react-icons/fi";
import AnimateOnScroll from "./AnimateOnScroll";
import { contact, interests } from "./portfolioData";
import SectionHeading from "./SectionHeading";
import styles from "./Sections.module.css";

const icons = [FiMessageCircle, FiShoppingBag, FiZap, FiMonitor, FiTool, FiGlobe];
const links = [
  { label: contact.email, href: `mailto:${contact.email}`, icon: FiMail },
  { label: "LinkedIn", href: contact.linkedin, icon: FiLinkedin },
  { label: "GitHub", href: contact.github, icon: FiGithub },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <AnimateOnScroll className={styles.split}>
        <div>
          <SectionHeading title="Let’s Connect" />
          <p className={styles.intro}>{contact.availability}</p>
          <div className={styles.links}>
            {links.map(({ label, href, icon: Icon }) => (
              <a href={href} key={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noopener noreferrer">
                <Icon aria-hidden /><span>{label}</span><FiArrowUpRight aria-hidden />
              </a>
            ))}
          </div>
          <p className={styles.small}>{contact.location}<br />{contact.languages}</p>
        </div>
        <div>
          <h3 className={styles.curiosity}>What I’m Curious About</h3>
          <ul className={styles.interests}>
            {interests.map(([title, description], index) => {
              const Icon = icons[index] || FiGlobe;
              return <li key={title}><Icon aria-hidden /><h4>{title}</h4><p>{description}</p></li>;
            })}
          </ul>
        </div>
      </AnimateOnScroll>
    </section>
  );
}
