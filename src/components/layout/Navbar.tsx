"use client";

import { ArrowDownToLine, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { profile } from "@/data/profile";

const navigationItems = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Achievements", href: "/#achievements" },
] as const;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () => {
      const nextState = window.scrollY > 24;
      setIsScrolled((currentState) => currentState === nextState ? currentState : nextState);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuToggle.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-nav__brand" href="/" aria-label="Trinab Shan home" onClick={closeMenu}>
          <Image src="/brand/ts-monogram.png" width={406} height={382} alt="" priority />
        </Link>

        <div className="site-nav__desktop">
          <div className="site-nav__mid-links">
            <Link className="site-nav__link" href="/#about">About</Link>
            <span className="site-nav__separator" aria-hidden="true">·</span>
            <Link className="site-nav__link" href="/#projects">
              Projects <span className="site-nav__count">(06)</span>
            </Link>
            <span className="site-nav__separator" aria-hidden="true">·</span>
            <Link className="site-nav__link" href="/#achievements">Achievements</Link>
          </div>
          <div className="site-nav__actions">
            <Link className="site-nav__resume" href={profile.resume} target="_blank" rel="noreferrer">
              Resume PDF <ArrowDownToLine size={13} strokeWidth={1.7} aria-hidden="true" />
            </Link>
            <Link className="site-nav__contact" href="/#contact">
              Contact <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <button
          ref={menuToggle}
          className="site-nav__menu-toggle"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </nav>

      <div
        className={`site-nav__mobile-panel${isMenuOpen ? " site-nav__mobile-panel--open" : ""}`}
        id="mobile-navigation"
        aria-hidden={!isMenuOpen}
      >
        {navigationItems.map((item) => (
          <Link key={item.href} className="site-nav__mobile-link" href={item.href} onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
            {item.label}{item.label === "Projects" ? <span>(06)</span> : null}
          </Link>
        ))}
        <Link className="site-nav__mobile-link" href={profile.resume} target="_blank" rel="noreferrer" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
          Resume PDF <ArrowDownToLine size={15} aria-hidden="true" />
        </Link>
        <Link className="site-nav__mobile-link site-nav__mobile-link--contact" href="/#contact" onClick={closeMenu} tabIndex={isMenuOpen ? 0 : -1}>
          Contact <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
