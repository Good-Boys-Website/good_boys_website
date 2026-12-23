// The home page's "Get A Custom Quote" button: scrolls smoothly down to the quote form.
"use client";

// A short pause before scrolling, so the button's press shows first.
const SCROLL_DELAY_MS = 200;

export default function QuoteButton({ className }) {
  function scrollToForm() {
    setTimeout(() => {
      document
        .getElementById("quoteform")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, SCROLL_DELAY_MS);
  }

  return (
    <button className={className} onClick={scrollToForm}>
      Get A Custom Quote
    </button>
  );
}
