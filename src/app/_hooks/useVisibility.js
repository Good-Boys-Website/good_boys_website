// Whether an element is in view, for the fade-in-on-scroll effects. Returns a ref to put on the
// element and whether at least `threshold` of it is visible. It turns false again once the
// element leaves the view, so the effect replays each time it is scrolled to.
import { useEffect, useRef, useState } from "react";

export function useVisibility(threshold = 0.1) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}
