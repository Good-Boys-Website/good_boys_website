// Whether the page is scrolled past `fraction` of the window's height, for the navbar that rolls
// up once the visitor starts scrolling. Checked once on mount too, so a page reloaded partway
// down starts in the scrolled state.
import { useEffect, useState } from "react";

export function useScrolledPast(fraction) {
  const [isScrolledPast, setIsScrolledPast] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolledPast(window.scrollY > window.innerHeight * fraction);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fraction]);

  return isScrolledPast;
}
