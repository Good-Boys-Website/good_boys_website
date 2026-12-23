// The home page's floating arrow (desktop only, hidden by the CSS on smaller screens). It shows
// once the page is scrolled 600px down; a click scrolls to the next [data-scroll-section], or
// back to the top from the bottom of the page, where the arrow points up.
"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";

import styles from "@/app/_styling/scroll_to_content.module.css";

const SHOW_AFTER_PX = 600;
// How close to the bottom counts as the end of the page.
const BOTTOM_TOLERANCE_PX = 5;

export default function ScrollToContent() {
  const sectionRefs = useRef([]);
  // The index of the section whose top is nearest the top of the window.
  const currentIndex = useRef(0);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    sectionRefs.current = Array.from(
      document.querySelectorAll("[data-scroll-section]"),
    );

    function handleScroll() {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > SHOW_AFTER_PX);

      let closestIndex = 0;
      let closestOffset = Infinity;
      sectionRefs.current.forEach((section, index) => {
        const offset = Math.abs(section.getBoundingClientRect().top);
        if (offset < closestOffset) {
          closestOffset = offset;
          closestIndex = index;
        }
      });
      currentIndex.current = closestIndex;

      setIsAtEnd(
        window.innerHeight + scrollY >=
          document.body.scrollHeight - BOTTOM_TOLERANCE_PX,
      );
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleScrollClick() {
    if (isAtEnd) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const nextSection = sectionRefs.current[currentIndex.current + 1];
    nextSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <button
      type="button"
      aria-label={isAtEnd ? "Scroll to top" : "Scroll to next content section"}
      className={`${styles.scroll} ${
        isVisible ? styles.visible : styles.hidden
      }`}
      onClick={handleScrollClick}
    >
      {isAtEnd ? (
        <FaArrowUp className={styles.arrow} />
      ) : (
        <FaArrowDown className={styles.arrow} />
      )}
    </button>
  );
}
