// The success modal shown after the quote form or the contact form sends. Closes with its close
// icon (by click, or Enter or Space once focused) or with Escape.
"use client";

import { useEffect } from "react";
import Image from "next/image";
import { IoCloseOutline } from "react-icons/io5";

import { mascot } from "@/app/_data/data";

import styles from "@/app/_styling/quote_form.module.css";

export default function MessageSentModal({ isModalVisible, closeModal }) {
  // Escape closes the modal wherever focus is, while it is open.
  useEffect(() => {
    if (!isModalVisible) return;
    function handleKeyDown(event) {
      if (event.key === "Escape") closeModal();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isModalVisible, closeModal]);

  if (!isModalVisible) return null;

  // The close icon is styled as it is, so it is given a button's role and keys in place of
  // being wrapped in a <button>, which the global button styles would restyle.
  function handleCloseKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    closeModal();
  }

  return (
    <div
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="message-sent-heading"
    >
      <div className={styles.modalContent}>
        <Image
          className={styles.mascot}
          src={mascot.src}
          alt={mascot.alt}
          width={mascot.width}
          height={mascot.height}
        />
        <div className={styles.modalSection}>
          <div className={styles.modalSectionTop}>
            <p id="message-sent-heading" className={styles.modalMessageHeader}>
              Message Sent!
            </p>
            <IoCloseOutline
              className={styles.closeButton}
              role="button"
              tabIndex={0}
              aria-label="Close"
              onClick={closeModal}
              onKeyDown={handleCloseKeyDown}
            />
          </div>
          <p className={styles.modalMessage}>
            We can&apos;t wait to meet your dog
          </p>
        </div>
      </div>
    </div>
  );
}
