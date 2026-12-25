// The home page's "Get A Custom Quote" button: scrolls down to the quote form, then moves focus to
// the form's heading, so a keyboard or screen reader user lands on the form too. The scroll is
// smooth unless the visitor asks for less motion.
"use client";

// A short pause before scrolling, so the button's press shows first.
const SCROLL_DELAY_MS = 200;

export default function QuoteButton({ className }) {
  function scrollToForm() {
    const prefersLessMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setTimeout(() => {
      document.getElementById("quoteform")?.scrollIntoView({
        behavior: prefersLessMotion ? "auto" : "smooth",
        block: "start",
      });
      // preventScroll: the scroll above already brings the form into view.
      document
        .getElementById("quoteform-heading")
        ?.focus({ preventScroll: true });
    }, SCROLL_DELAY_MS);
  }

  return (
    <button className={className} onClick={scrollToForm}>
      Get A Custom Quote
    </button>
  );
}
