// An image that takes `visibleClassName` while it is in view, for the fade-in-on-scroll photos.
// The page's CSS module owns both classes; every other prop goes to next/image. The global reveal
// class shows it at once for visitors who ask for less motion (globals.css).
"use client";

import Image from "next/image";

import { useVisibility } from "@/app/_hooks/useVisibility";

export default function RevealImage({
  className,
  visibleClassName,
  alt,
  ...imageProps
}) {
  const [ref, isVisible] = useVisibility();

  return (
    <Image
      ref={ref}
      className={`reveal ${className} ${isVisible ? visibleClassName : ""}`}
      alt={alt}
      {...imageProps}
    />
  );
}
