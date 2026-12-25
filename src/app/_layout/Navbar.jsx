// The site's navigation, fixed to the top of the window: the desktop bar (the logo at the left,
// then the links and Book here), and on smaller screens a logo with a hamburger button that opens
// the mobile menu. Once the page is scrolled past 15% of the window's height the desktop bar rolls
// up (shorter, with a smaller logo) to leave more of the page in view, and says so in data-compact
// (the accessibility menu follows it); the phone bar keeps one size. Each logo is a
// ResponsiveThemeImage, showing its light or dark version to match the theme; on the home page a
// logo scrolls back to the top. The mobile menu closes on a link or logo click (the current
// page's included), on Escape (focus returns to the hamburger), on a tap outside the bar, and on
// every navigation.
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import ResponsiveThemeImage from "@/app/_components/ResponsiveThemeImage";
import { logo } from "@/app/_data/photos";
import { useScrolledPast } from "@/app/_hooks/useScrolledPast";

import styles from "@/app/_styling/navbar.module.css";

// How far down, as a fraction of the window's height, the bar rolls up.
const ROLL_UP_AT = 0.15;

// The pages in both navs, in order.
const NAV_LINKS = [
  { href: "/services", label: "SERVICES" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "ABOUT" },
  { href: "/staff", label: "STAFF" },
  { href: "/contact_us", label: "CONTACT US" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isCompact = useScrolledPast(ROLL_UP_AT);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The page the menu was last opened or closed on. When the path changes the menu closes,
  // during the render rather than in an effect, so it never shows open on the new page.
  const [menuPathname, setMenuPathname] = useState(pathname);
  const headerRef = useRef(null);
  const hamburgerRef = useRef(null);

  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // While the menu is open, Escape closes it and returns focus to the hamburger, and a tap or
  // click anywhere outside the bar closes it.
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      hamburgerRef.current?.focus();
    }

    function handlePointerDown(event) {
      if (headerRef.current?.contains(event.target)) return;
      setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isMenuOpen]);

  function toggleMenu() {
    setIsMenuOpen((isOpen) => !isOpen);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }
  // A logo is a link home. On the home page itself it scrolls back to the top instead, smoothly
  // unless the visitor asks for less motion (a link to the current page does nothing on its own).
  function handleLogoClick(event) {
    closeMenu();
    if (pathname !== "/") return;

    event.preventDefault();
    const prefersLessMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersLessMotion ? "auto" : "smooth",
    });
  }

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isCompact ? styles.compact : ""} ${isMenuOpen ? styles.menuOpen : ""}`}
      // The roll-up as a plain attribute too, so the accessibility menu's CSS can follow the bar.
      data-compact={isCompact || undefined}
    >
      <nav className={styles.nav} aria-label="Main">
        <div className={styles.navLogoContainer}>
          <Link href="/" aria-label="Go to homepage" onClick={handleLogoClick}>
            <ResponsiveThemeImage
              photoData={logo}
              className={styles.navLogo}
              sizes="300px"
            />
          </Link>
        </div>
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            <p className={styles.link}>{link.label}</p>
          </Link>
        ))}
        <Link href="/services">
          <span className={`gbButton ${styles.buttonText}`}>BOOK HERE</span>
        </Link>
      </nav>

      <nav className={styles.mobileNav} aria-label="Main">
        <Link href="/" aria-label="Go to homepage" onClick={handleLogoClick}>
          <ResponsiveThemeImage
            photoData={logo}
            className={styles.navLogoMobile}
            sizes="180px"
          />
        </Link>

        {/* The hamburger, styled by its id. */}
        <button
          ref={hamburgerRef}
          type="button"
          id={styles.hamMenuContainer}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
        >
          <span
            className={`${styles.menuButtonBurger} ${
              isMenuOpen ? styles.open : ""
            }`}
          ></span>
        </button>

        {/* The menu's panel, sliding down from under the bar when opened (navbar.module.css),
            as legacyTattoo's does. */}
        <div
          className={`${styles.menuPanel} ${isMenuOpen ? styles.menuPanelOpen : ""}`}
        >
          <ul id="mobile-menu" className={styles.menu}>
            {NAV_LINKS.map((link) => (
              <li key={link.href} className={styles.navItem}>
                <Link
                  className={`${styles.link} ${styles.menuLink}`}
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
