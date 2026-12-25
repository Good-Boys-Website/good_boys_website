// The Contact Us page's form: first and last name, email and message, all required, sent
// through EmailJS (useEmailForm), then the success modal.
"use client";

import { useState } from "react";

import MessageSentModal from "./MessageSentModal";
import { useEmailForm } from "@/app/_hooks/useEmailForm";

import styles from "@/app/_styling/contact_us.module.css";

const EMPTY_MESSAGE = {
  owner_first_name: "",
  owner_last_name: "",
  owner_email: "",
  owner_message: "",
};
const REQUIRED_FIELDS = Object.keys(EMPTY_MESSAGE);

export default function ContactForm() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {
    formRef,
    formValues,
    handleInputChange,
    validationError,
    isLoading,
    messageStatus,
    sendEmail,
  } = useEmailForm(EMPTY_MESSAGE, REQUIRED_FIELDS);

  function handleSubmit(event) {
    sendEmail(event, process.env.NEXT_PUBLIC_EMAILJS_CONTACT_FORM_ID, () =>
      setIsModalVisible(true),
    );
  }

  return (
    <>
      <form className={styles.form} ref={formRef} onSubmit={handleSubmit}>
        {/* Two fields, as the EmailJS contact template reads them (owner_first_name and
            owner_last_name), until the form moves to the CMS (issue #112). */}
        <div className={styles.nameSection}>
          <div className={styles.nameField}>
            <label className={styles.formLabel} htmlFor="contact-first-name">
              First name*
            </label>
            <input
              id="contact-first-name"
              className={styles.formInput}
              type="text"
              name="owner_first_name"
              autoComplete="given-name"
              value={formValues.owner_first_name}
              onChange={handleInputChange}
            />
          </div>
          <div className={styles.nameField}>
            <label className={styles.formLabel} htmlFor="contact-last-name">
              Last name*
            </label>
            <input
              id="contact-last-name"
              className={styles.formInput}
              type="text"
              name="owner_last_name"
              autoComplete="family-name"
              value={formValues.owner_last_name}
              onChange={handleInputChange}
            />
          </div>
        </div>
        <label className={styles.formLabel} htmlFor="contact-email">
          Email*
        </label>
        <input
          id="contact-email"
          className={styles.formInput}
          type="email"
          name="owner_email"
          autoComplete="email"
          value={formValues.owner_email}
          onChange={handleInputChange}
        />
        <label className={styles.formLabel} htmlFor="contact-message">
          Your message*
        </label>
        <textarea
          id="contact-message"
          className={styles.formInputMessage}
          name="owner_message"
          placeholder="Enter your question or message"
          value={formValues.owner_message}
          onChange={handleInputChange}
        />
        <p className={styles.requiredMessage}>*Required</p>
        <input
          className={styles.formButton}
          type="submit"
          value={isLoading ? "Sending..." : "Send"}
          disabled={isLoading}
        />

        <div aria-live="polite">
          {validationError.owner_first_name && (
            <p className={styles.validateMessage}>
              *Please enter your first name*
            </p>
          )}
          {validationError.owner_last_name && (
            <p className={styles.validateMessage}>
              *Please enter your last name*
            </p>
          )}
          {validationError.owner_email && (
            <p className={styles.validateMessage}>
              *Please enter a valid email address*
            </p>
          )}
          {validationError.owner_message && (
            <p className={styles.validateMessage}>
              *Please leave a question or message*
            </p>
          )}
          {messageStatus === "error" && (
            <p className={styles.validateMessage}>
              *Message failed to send. Please try again*
            </p>
          )}
        </div>
      </form>
      <MessageSentModal
        isModalVisible={isModalVisible}
        closeModal={() => setIsModalVisible(false)}
      />
    </>
  );
}
