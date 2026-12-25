// The About page: Nick and Arthur's story and mission, with photos that fade in on scroll. Each
// part is a row, its copy beside its photo on desktop; on phones a second copy of each photo sits
// between the paragraphs.
import Link from "next/link";

import RevealImage from "@/app/_components/RevealImage";
import { PHONE_SIZES } from "@/app/_data/photos";

import styles from "@/app/_styling/about.module.css";

export const metadata = {
  title: "About Us",
  description:
    "Meet Nick & Arthur, the two dog-lovers behind Good Boys Dog Grooming, a family-owned salon in Chicago.",
};

export default function About() {
  return (
    <main>
      <section className={styles.row}>
        <div className={styles.copy}>
          <h1 className={styles.header}>Meet Nick & Arthur</h1>
          <p className={styles.subheader}>Two dog-lovers with a mission.</p>

          <RevealImage
            className={`roundedPhoto ${styles.photoMobile}`}
            sizes={PHONE_SIZES}
            visibleClassName={styles.visibleMobile}
            src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747398710/gb_owners_c_crop_w_1400_h_1800_jxvarn.jpg"
            alt="Nick and Arthur with their two poodles in front of a Christmas tree"
            width={1400}
            height={1600}
          />

          <h2 className={styles.copyHeader}>Who we are</h2>
          <p className={styles.copySection}>
            In 2018, fate (and a shared love for dogs) brought Arthur and Nick
            together in Chicago. Fast forward to 2020, and they embarked on a
            heartwarming journey to add a furry family member - that&apos;s when
            they bought their Standard Poodle, Ezekiel!
          </p>
          <p className={styles.copySection}>
            Nick, the mastermind behind the shears, brings over 7 years of
            experience in the world of dog grooming to the table. With a paw-
            sitively impressive track record as an award-winning dog groomer,
            Nick&apos;s passion for pampering pooches knows no bounds. His heart
            beats for poodles and all things creative in dog grooming!
          </p>
          <p className={styles.copySection}>
            Arthur, the numbers whiz, holds a BA in Business Analytics and
            spends his days crunching data as a full-time analyst. He takes the
            lead in managing the admin and financial aspects of our furry
            venture.
          </p>

          <RevealImage
            className={`roundedPhoto ${styles.photoMobile}`}
            sizes={PHONE_SIZES}
            visibleClassName={styles.visibleMobile}
            src="https://res.cloudinary.com/do4shdwcc/image/upload/v1744681698/IMG_5455_gamb5j.jpg"
            alt="Nick and Arthur's two poodles in matching sweaters by the Christmas tree"
            width={1600}
            height={2000}
          />
        </div>
        <RevealImage
          className={styles.photo}
          sizes="500px"
          visibleClassName={styles.visible}
          src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747398710/gb_owners_c_crop_w_1400_h_1800_jxvarn.jpg"
          alt="Nick and Arthur with their two poodles in front of a Christmas tree"
          width={1400}
          height={1600}
          priority
        />
      </section>
      <section className={styles.row}>
        <div className={styles.copy}>
          <h2 className={styles.copyHeader}>Our Mission</h2>
          <p className={styles.copySection}>
            At Good Boys, our mission is simple yet heartfelt: we&apos;re all
            about making tails wag and fur shine! We strive to provide every dog
            with a beautiful groom in an environment that&apos;s as comfy as
            their favorite napping spot. Stress? That&apos;s a word we
            don&apos;t understand - our four- legged clients experience only
            low-stress pampering and positive vibes.
          </p>
          <p className={styles.copySection}>
            So, whether you&apos;re here to learn more about us, book an
            appointment for your fur baby, or simply share your love for all
            things canine, we&apos;re thrilled to have you join us on this
            tail-wagging adventure. Welcome to the Good Boys family!
          </p>
          <Link href="/services" className={styles.buttonLink}>
            <span className={`gbButton blueOnPhones ${styles.button}`}>
              Book Now
            </span>
          </Link>
        </div>
        <RevealImage
          className={styles.photo}
          sizes="500px"
          visibleClassName={styles.visible}
          src="https://res.cloudinary.com/do4shdwcc/image/upload/v1744681698/IMG_5455_gamb5j.jpg"
          alt="Nick and Arthur's two poodles in matching sweaters by the Christmas tree"
          width={1600}
          height={2000}
        />
      </section>
    </main>
  );
}
