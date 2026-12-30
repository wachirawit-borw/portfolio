"use client";
import { useState, type FC, type MouseEvent } from "react";
import clsx from 'clsx';
import NavLink, { type NavLinkData } from "@/components/NavLink";

const MenuIcon: FC<{ className?: string }> = ({ className }) => (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 7h20M8 16h14" />
    </svg>
);
const XIcon: FC<{ className?: string }> = ({ className }) => (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

type HeaderProps = {
    navLinks: NavLinkData[];
    activeSection: string;
    isScrolled: boolean;
    handleSmoothScroll: (e: MouseEvent<HTMLAnchorElement>) => void;
};

const HeaderMobile: FC<HeaderProps> = ({ navLinks, activeSection, isScrolled, handleSmoothScroll }) => {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
        handleSmoothScroll(e);
        setMenuOpen(false);
    };

    return (
        <>
            <header className={clsx(
                'fixed w-full px-[6.2vw] py-[clamp(12px,3.3svh,40px)] flex justify-between items-center top-0 z-50 transition-all duration-300',
                {
                    'bg-[#131312]/95 backdrop-blur-sm shadow-lg !py-3': isScrolled,
                    'bg-transparent': !isScrolled
                }
            )}>
                <a href="#home" onClick={handleLinkClick} className="flex items-center gap-2 text-[clamp(20px,1.38vw,30px)] tracking-tight font-extrabold text-white" aria-label="ZURFRK home">
                <svg className="w-[1.25em] text-[#ffab64]" viewBox="0 0 32 30" fill="currentColor" aria-hidden="true">
                    <path d="M5 2h26L10 23h11l-5 5H0L21 7H0zM21 28l5-5h6l-5 5z" />
                </svg>
                ZURFRK
            </a>
                <button
                    aria-label="Toggle mobile navigation" aria-expanded={menuOpen}
                    className="z-50 text-white"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? <XIcon /> : <MenuIcon />}
                </button>
            </header>
            {menuOpen && (
                <nav
                    className={clsx(
                        "fixed inset-0 z-40 flex flex-col items-center justify-center gap-y-6",
                        "bg-[#131312] overflow-y-auto"
                    )}
                >
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.href}
                            link={link}
                            isActive={activeSection === link.href.substring(1)}
                            onClick={handleLinkClick}
                            activeClassName="text-[#ffab64] font-bold"
                            inactiveClassName="text-white hover:text-[#ffab64]"
                            className="block text-center text-2xl"
                        />
                    ))}
                </nav>
            )}
        </>
    );
};

export default HeaderMobile;