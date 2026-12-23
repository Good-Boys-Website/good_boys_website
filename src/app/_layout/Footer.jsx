// The site's footer: the mascot, the address, phone and email, the Book Now and Contact Us
// buttons, the social links and the page links.
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa";

import { mascot } from "@/app/_data/data";

import styles from "@/app/_styling/footer.module.css";

export default function Footer() {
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
            <p className={styles.footerButtonOne}>BOOK NOW</p>
          </Link>
          <Link href="/contact_us">
            <p className={styles.footerButton}>CONTACT US</p>
          </Link>
        </div>
      </section>
      <section data-scroll-section className={styles.linkSection}>
        <div className={styles.iconSection}>
          <a
            href="https://www.facebook.com/gboysdoggrooming"
            aria-label="Good Boys Dog Grooming on Facebook"
            target="_blank"
          >
            <FaFacebook className={styles.icon} />
          </a>
          <a
            href="https://www.instagram.com/gbdoggrooming/?hl=en"
            aria-label="Good Boys Dog Grooming on Instagram"
            target="_blank"
          >
            <FaInstagram className={styles.icon} />
          </a>
        </div>
        <div className={styles.links}>
          <Link href="/">
            <p className={styles.link}>HOME</p>
          </Link>
          <Link href="/services">
            <p className={styles.link}>SERVICES</p>
          </Link>
          <Link href="/faq">
            <p className={styles.link}>FAQ</p>
          </Link>
          <Link href="/about">
            <p className={styles.link}>ABOUT</p>
          </Link>
          <Link href="/staff">
            <p className={styles.link}>STAFF</p>
          </Link>
        </div>
      </section>
    </footer>
  );
}
