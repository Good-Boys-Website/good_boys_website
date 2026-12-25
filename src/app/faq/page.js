// The FAQ page: a banner photo (desktop and mobile versions), the questions and answers from
// _data, and a link to book.
import Link from "next/link";

import FaqCard from "@/app/_components/FaqCard";
import ResponsiveImage from "@/app/_components/ResponsiveImage";
import { faqs } from "@/app/_data/data";
import { faqPhoto, MOBILE_QUERY } from "@/app/_data/photos";

import styles from "@/app/_styling/faq.module.css";

export const metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about grooming appointments, pricing and what to expect at Good Boys Dog Grooming in Chicago.",
};

export default function Faq() {
  return (
    <main className="fade-in">
      <section>
        <h1 className={styles.header}>You have questions - we have answers.</h1>
        <p className={styles.subheader}>
          Below are some commonly asked questions by clients:
        </p>
        <ResponsiveImage
          photoData={faqPhoto}
          mobileQuery={MOBILE_QUERY}
          className={styles.faqPhoto}
        />
      </section>
      <section>
        <ul>
          {faqs.map((faq) => (
            <FaqCard key={faq.id} question={faq.question} answer={faq.answer} />
          ))}
        </ul>
      </section>
      <section className={styles.buttonSection}>
        <Link href="/services" className={styles.buttonLink}>
          <span className={`gbButton blueOnPhones ${styles.button}`}>
            Book A Spa Day
          </span>
        </Link>
      </section>
    </main>
  );
}
