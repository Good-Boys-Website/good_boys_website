// The site's navigation: the desktop bar (links either side of the logo), and on smaller screens
// a logo with a hamburger that opens the mobile menu. Each logo has a light and a dark version,
// swapped by the CSS on the system's color scheme. The mobile menu closes on every navigation.
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "@/app/_styling/navbar.module.css";

const LOGO_SRC =
  "https://res.cloudinary.com/do4shdwcc/image/upload/v1743860689/Logo_Extraction_4_kfuxzj.png";
const LOGO_DARK_SRC =
  "https://res.cloudinary.com/do4shdwcc/image/upload/v1746153393/GB_Logo_-_Dark_Mode_3_uhzref.png";
const LOGO_ALT = "Good Boys Premium Dog Grooming";
const LOGO_SIZE = 1563;

const MOBILE_LINKS = [
  { href: "/services", label: "SERVICES" },
  { href: "/faq", label: "FAQs" },
  { href: "/about", label: "ABOUT" },
  { href: "/staff", label: "STAFF" },
  { href: "/contact_us", label: "CONTACT US" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // The page the menu was last opened or closed on. When the path changes the menu closes,
  // during the render rather than in an effect, so it never shows open on the new page.
  const [menuPathname, setMenuPathname] = useState(pathname);

  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((isOpen) => !isOpen);
  }

  function handleMenuKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    toggleMenu();
  }

  return (
    <>
      <nav className={`${styles.nav} fade-in`}>
        <Link href="/services">
          <p className={styles.link}>SERVICES</p>
        </Link>
        <Link href="/faq">
          <p className={styles.link}>FAQ</p>
        </Link>
        <Link href="/about">
          <p className={styles.link}>ABOUT</p>
        </Link>
        <div className={styles.navLogoContainer}>
          <Link href="/" aria-label="Go to homepage">
            <Image
              className={styles.navLogo}
              src={LOGO_SRC}
              alt={LOGO_ALT}
              width={LOGO_SIZE}
              height={LOGO_SIZE}
              priority
            />
          </Link>
          <Link href="/" aria-label="Go to homepage">
            <Image
              className={styles.navLogoDark}
              src={LOGO_DARK_SRC}
              alt={LOGO_ALT}
              width={LOGO_SIZE}
              height={LOGO_SIZE}
              loading="lazy"
            />
          </Link>
        </div>
        <Link href="/staff">
          <p className={styles.link}>STAFF</p>
        </Link>
        <Link href="/contact_us">
          <p className={styles.link}>CONTACT US</p>
        </Link>
        <Link href="/services">
          <span className={`gbButton ${styles.buttonText}`}>BOOK HERE</span>
        </Link>
      </nav>

      <nav className={`${styles.mobileNav} fade-in`}>
        <Link href="/" aria-label="Go to homepage">
          <Image
            className={styles.navLogoMobile}
            src={LOGO_SRC}
            alt={LOGO_ALT}
            width={LOGO_SIZE}
            height={LOGO_SIZE}
          />
        </Link>
        <Link href="/" aria-label="Go to homepage">
          <Image
            className={styles.navLogoMobileDark}
            src={LOGO_DARK_SRC}
            alt={LOGO_ALT}
            width={LOGO_SIZE}
            height={LOGO_SIZE}
            loading="lazy"
          />
        </Link>

        {/* The hamburger: a div styled by its id, made a keyboard-usable button with its role. */}
        <div
          id={styles.hamMenuContainer}
          role="button"
          tabIndex={0}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={toggleMenu}
          onKeyDown={handleMenuKeyDown}
        >
          <div
            className={`${styles.menuButtonBurger} ${
              isMenuOpen ? styles.open : ""
            }`}
          ></div>
        </div>
      </nav>

      <menu
        id="mobile-menu"
        className={`${styles.menu} ${isMenuOpen ? styles.active : ""}`}
        aria-label="Mobile Navigation"
      >
        {MOBILE_LINKS.map((link) => (
          <div key={link.href} className={styles.navItem}>
            <Link className={styles.navContainer} href={link.href}>
              <h4 className={styles.link}>{link.label}</h4>
            </Link>
          </div>
        ))}
      </menu>
    </>
  );
}
