// The site's footer: the mascot, the address, phone and email, and the Book Now and Contact Us
// buttons, then the copyright line (its year kept current by CurrentYear), crediting 3D Web Dev
// with a link to its site. The link opens in a new tab with rel="noopener", which still tells 3D
// Web Dev's analytics the visit came from this site.
import Image from "next/image";
import Link from "next/link";

import CurrentYear from "@/app/_components/CurrentYear";
import { mascot } from "@/app/_data/data";

import styles from "@/app/_styling/footer.module.css";

const STUDIO_NAME = "3D Web Dev";
const STUDIO_URL = "https://3dwebdev.com/";

export default function Footer() {
  // The Footer is a Server Component on a static page, so this is the year the site was built.
  const buildYear = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} fade-in`}>
      <section className={styles.footerCtas}>
        <div className={styles.leftContainer}>
          <Image
            className={styles.mascot}
            src={mascot.src}
            alt={mascot.alt}
            width={mascot.width}
            height={mascot.height}
          />
          <div className={styles.contacts}>
            <p className={styles.contactAddress}>
              1615 W Montrose Ave, Chicago, IL 60613
            </p>
            <p className={styles.contact}>
              <a href="tel:+1-312-735-4214">(312) 735-4214</a>
            </p>
            <p className={styles.contact}>
              <a href="mailto:gbdoggrooming@gmail.com">
                gbdoggrooming@gmail.com
              </a>
            </p>
          </div>
        </div>
        <div className={styles.buttonSection}>
          <Link href="/services">
            <span className={`gbButton ${styles.footerButtonOne}`}>
              BOOK NOW
            </span>
          </Link>
          <Link href="/contact_us">
            <span className={`gbButton ${styles.footerButton}`}>
              CONTACT US
            </span>
          </Link>
        </div>
      </section>
      <p className={styles.credit}>
        <span className={styles.creditLine}>
          &copy; <CurrentYear buildYear={buildYear} /> Good Boys Dog Grooming.
        </span>{" "}
        <span className={styles.creditLine}>
          Website by{" "}
          <a href={STUDIO_URL} target="_blank" rel="noopener">
            {STUDIO_NAME}
          </a>
          .
        </span>
      </p>
    </footer>
  );
}
