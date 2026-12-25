// The home page's custom quote form: name, email, service, dog breed, weight range and optional
// extra information, sent through EmailJS (useEmailForm), then the success modal.
"use client";

import { useState } from "react";

import DogBreedSelect from "./DogBreedSelect";
import MessageSentModal from "./MessageSentModal";
import { dogBreeds, dogWeights, services } from "@/app/_data/data";
import { useEmailForm } from "@/app/_hooks/useEmailForm";

import styles from "@/app/_styling/quote_form.module.css";

const EMPTY_QUOTE = {
  owner_name: "",
  owner_email: "",
  service_type: "",
  dog_breed: "",
  dog_weight: "",
  owner_message: "",
};
// Additional information (owner_message) is optional.
const REQUIRED_FIELDS = [
  "owner_name",
  "owner_email",
  "service_type",
  "dog_breed",
  "dog_weight",
];

export default function QuoteForm() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const {
    formRef,
    formValues,
    setFormValues,
    handleInputChange,
    validationError,
    isLoading,
    messageStatus,
    sendEmail,
  } = useEmailForm(EMPTY_QUOTE, REQUIRED_FIELDS);

  function setField(name, value) {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    sendEmail(event, process.env.NEXT_PUBLIC_EMAILJS_REQUEST_QUOTE_ID, () =>
      setIsModalVisible(true),
    );
  }

  return (
    <section className={styles.formContainer} id="quoteform">
      {/* Focusable from script only: QuoteButton moves focus here after scrolling. */}
      <h2 id="quoteform-heading" className={styles.formHeader} tabIndex={-1}>
        Get a custom quote for your dog.
      </h2>
      <form className={styles.form} ref={formRef} onSubmit={handleSubmit}>
        <label className={styles.formLabel} htmlFor="quote-name">
          Full Name*
        </label>
        <input
          id="quote-name"
          className={styles.formInput}
          type="text"
          name="owner_name"
          autoComplete="name"
          value={formValues.owner_name}
          onChange={handleInputChange}
        />
        <label className={styles.formLabel} htmlFor="quote-email">
          Email*
        </label>
        <input
          id="quote-email"
          className={styles.formInput}
          type="email"
          name="owner_email"
          autoComplete="email"
          value={formValues.owner_email}
          onChange={handleInputChange}
        />
        <label className={styles.formLabel} htmlFor="quote-service">
          Service needed*
        </label>
        <select
          id="quote-service"
          className={styles.formSelect}
          name="service_type"
          value={formValues.service_type}
          onChange={(event) => setField("service_type", event.target.value)}
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>

        <label className={styles.formLabel} htmlFor={styles.dogBreedInput}>
          Dog breed*
        </label>
        <DogBreedSelect
          value={formValues.dog_breed}
          onChange={(breed) => setField("dog_breed", breed)}
          options={dogBreeds}
        />

        <label className={styles.formLabel} htmlFor="quote-weight">
          Weight*
        </label>
        <select
          id="quote-weight"
          className={styles.formSelect}
          name="dog_weight"
          value={formValues.dog_weight}
          onChange={(event) => setField("dog_weight", event.target.value)}
        >
          <option value="">Select a weight range</option>
          {dogWeights.map((weight) => (
            <option key={weight} value={weight}>
              {weight}
            </option>
          ))}
        </select>

        <label className={styles.formLabel} htmlFor="quote-message">
          Additional information:
        </label>
        <textarea
          id="quote-message"
          className={styles.formInputMessage}
          name="owner_message"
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
          {validationError.owner_name && (
            <p className={styles.validateMessage}>*Please enter your name*</p>
          )}
          {validationError.owner_email && (
            <p className={styles.validateMessage}>
              *Please enter a valid email address*
            </p>
          )}
          {validationError.service_type && (
            <p className={styles.validateMessage}>
              *Please select your dog&apos;s service*
            </p>
          )}
          {validationError.dog_breed && (
            <p className={styles.validateMessage}>
              *Please select your dog&apos;s breed*
            </p>
          )}
          {validationError.dog_weight && (
            <p className={styles.validateMessage}>
              *Please select your dog&apos;s weight range*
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
    </section>
  );
}
