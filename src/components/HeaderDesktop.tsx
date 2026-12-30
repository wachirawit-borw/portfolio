"use client";
import type { FC, MouseEvent } from "react";
import clsx from 'clsx';
import NavLink, { type NavLinkData } from "@/components/NavLink";

type HeaderDesktopProps = {
    navLinks: NavLinkData[];
    activeSection: string;
    isScrolled: boolean;
    handleSmoothScroll: (e: MouseEvent<HTMLAnchorElement>) => void;
};

const HeaderDesktop: FC<HeaderDesktopProps> = ({
    navLinks,
    activeSection,
    isScrolled,
    handleSmoothScroll
}) => {
    return (
        <header className={clsx(
            'fixed w-full px-[6.2vw] py-[clamp(12px,3.3svh,40px)] flex justify-between items-center top-0 z-50 transition-all duration-300',
            { 'bg-[#131312]/95 backdrop-blur-sm shadow-lg !py-3': isScrolled, 'bg-transparent': !isScrolled }
        )}>
            <a href="#home" className="flex items-center gap-2 text-[clamp(20px,1.38vw,30px)] tracking-tight font-extrabold text-white" aria-label="ZURFRK home">
                <svg className="w-[1.25em] text-[#ffab64]" viewBox="0 0 32 30" fill="currentColor" aria-hidden="true">
                    <path d="M5 2h26L10 23h11l-5 5H0L21 7H0zM21 28l5-5h6l-5 5z" />
                </svg>
                ZURFRK
            </a>
            <nav className="hidden md:flex items-center gap-x-[2.25vw] text-[clamp(14px,0.97vw,20px)] font-medium">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.href}
                        link={link}
                        isActive={activeSection === link.href.substring(1)}
                        onClick={handleSmoothScroll}
                        activeClassName="text-white underline decoration-[#ffab64] decoration-2 underline-offset-8"
                        inactiveClassName="text-white hover:text-[#ffab64]"
                    />
                ))}
            </nav>
        </header>
    );
};

export default HeaderDesktop;