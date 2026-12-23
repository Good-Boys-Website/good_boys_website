// A <section> that takes `visibleClassName` while at least `threshold` of it is in view, for a
// section that fades in on scroll. The page's CSS module owns both classes.
"use client";

import { useVisibility } from "@/app/_hooks/useVisibility";

export default function RevealSection({
  className,
  visibleClassName,
  threshold,
  children,
}) {
  const [ref, isVisible] = useVisibility(threshold);

  return (
    <section
      ref={ref}
      className={`${className} ${isVisible ? visibleClassName : ""}`}
    >
      {children}
    </section>
  );
}
