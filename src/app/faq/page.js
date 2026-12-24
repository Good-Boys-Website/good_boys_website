// The FAQ page: a banner photo (desktop and mobile versions), the questions and answers from
// _data, and a link to book.
import Image from "next/image";
import Link from "next/link";

import FaqCard from "@/app/_components/FaqCard";
import { faqs } from "@/app/_data/data";

import styles from "@/app/_styling/faq.module.css";

export const metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about grooming appointments, pricing and what to expect at Good Boys Dog Grooming in Chicago.",
};

export default function Faq() {
  return (
    <main className={`${styles.page} fade-in`}>
      <h1 className={styles.header}>You have questions - we have answers.</h1>
      <p className={styles.subheader}>
        Below are some commonly asked questions by clients:
      </p>
      <Image
        className={styles.faqPhoto}
        src="https://res.cloudinary.com/do4shdwcc/image/upload/v1747398365/poodle_dog_groom_dye_c_crop_ar_16_9_mg9mss.jpg"
        alt="Photo of a freshly groomed dog"
        width={3024}
        height={1701}
        priority
      />
      <Image
        className={styles.faqPhotoMobile}
        src="https://res.cloudinary.com/do4shdwcc/image/upload/v1748573185/IMG_8215_puazk7.jpg"
        alt="Photo of a freshly groomed dog"
        width={2988}
        height={3388}
        priority
      />
      <ul className={styles.faqSection}>
        {faqs.map((faq) => (
          <FaqCard key={faq.id} question={faq.question} answer={faq.answer} />
        ))}
      </ul>
      <section data-scroll-section className={styles.buttonSection}>
        <Link href="/services" className={styles.buttonLink}>
          <span className={`gbButton ${styles.button}`}>Book A Spa Day</span>
        </Link>
      </section>
    </main>
  );
}
