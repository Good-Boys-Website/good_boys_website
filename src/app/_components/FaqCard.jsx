// One question and answer on the FAQ page: the question is the answer's heading (an h2). The answer
// fades in once most of the card is in view.
"use client";

import { useVisibility } from "@/app/_hooks/useVisibility";

import styles from "@/app/_styling/faq.module.css";

const VISIBLE_THRESHOLD = 0.6;

export default function FaqCard({ question, answer }) {
  const [ref, isVisible] = useVisibility(VISIBLE_THRESHOLD);

  return (
    <li ref={ref} className={styles.faq}>
      <h2 className={styles.question}>{question}</h2>
      <div className={styles.divider}></div>
      <p
        className={`reveal ${styles.answer} ${isVisible ? styles.visible : ""}`}
      >
        {answer}
      </p>
    </li>
  );
}
