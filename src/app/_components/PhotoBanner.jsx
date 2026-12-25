// The photo banner that opens a page (Services, Contact Us): on desktop the photo spans the window
// under the navbar, with the page's title and subtitle in white over it; on phones the title and
// subtitle come first, above the phone photo inside the page margins. The photo is one
// ResponsiveImage, so the browser downloads only the source it shows.
// `dim` darkens the desktop photo so the white title reads on it: "strong" or "light"
// (photo_banner.module.css). `isSubtitleSpaced` adds space between the desktop title and subtitle.
import ResponsiveImage from "@/app/_components/ResponsiveImage";
import { MOBILE_QUERY } from "@/app/_data/photos";

import styles from "@/app/_styling/photo_banner.module.css";

const DIM_CLASSES = { strong: styles.dimStrong, light: styles.dimLight };

export default function PhotoBanner({
  image,
  title,
  subtitle,
  dim,
  isSubtitleSpaced = false,
}) {
  return (
    <header className={`fullBleed flushTop ${styles.banner}`}>
      <ResponsiveImage
        photoData={image}
        mobileQuery={MOBILE_QUERY}
        className={`${styles.photo} ${DIM_CLASSES[dim]}`}
      />
      <div className={styles.copy}>
        <h1 className={styles.title}>{title}</h1>
        <p
          className={`${styles.subtitle} ${isSubtitleSpaced ? styles.subtitleSpaced : ""}`}
        >
          {subtitle}
        </p>
      </div>
    </header>
  );
}
