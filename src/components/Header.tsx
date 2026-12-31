"use client";
import { useState, useEffect, type MouseEvent } from "react";
import useScreenSize from "@/hooks/useScreenSize";
import HeaderDesktop from "./HeaderDesktop";
import HeaderMobile from "./HeaderMobile";
import { projectsSection } from "./projects/projectsData";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: `#${projectsSection.id}`, label: "Projects" },
  { href: "#contact",    label: "Contact" }
];

export default function Header() {
    const [activeSection, setActiveSection] = useState('home');
    const [isScrolled, setIsScrolled] = useState(false);
    const { isMobile } = useScreenSize();

    useEffect(() => {
        const update = () => {
            setIsScrolled(window.scrollY > 10);
            const sections = Array.from(document.querySelectorAll<HTMLElement>(".home-page > section[id]"));
            const marker = window.innerHeight * 0.3;
            const current = sections.filter(section => section.getBoundingClientRect().top <= marker).pop();
            if (current) setActiveSection(current.id);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    const handleSmoothScroll = (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = e.currentTarget.getAttribute('href');
        if (!href) return;
        
        const targetElement = document.getElementById(href.substring(1));
        if (targetElement) {
            e.preventDefault();
            if (window.location.hash !== href) window.history.pushState(null, '', href);
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    if (isMobile === null) {
        return null;
    }

    return isMobile ? (
        <HeaderMobile
            navLinks={navLinks}
            activeSection={activeSection}
            isScrolled={isScrolled}
            handleSmoothScroll={handleSmoothScroll}
        />
    ) : (
        <HeaderDesktop
            navLinks={navLinks}
            activeSection={activeSection}
            isScrolled={isScrolled}
            handleSmoothScroll={handleSmoothScroll}
        />
    );
}
