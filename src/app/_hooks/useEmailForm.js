// State and sending for the site's two EmailJS forms (the quote form and the contact form): the
// field values, which required fields are missing or invalid, and the send itself. EmailJS sends
// straight from the browser with its public key. Both forms move to the CMS's contact route
// (docs/cms/contact.md) in their own change, which removes this hook and @emailjs/browser.
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// requiredFields: the fields that must be filled; "owner_email" must also look like an email.
export function useEmailForm(initialFormState, requiredFields) {
  const formRef = useRef(null);
  const [formValues, setFormValues] = useState(initialFormState);
  const [validationError, setValidationError] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [messageStatus, setMessageStatus] = useState(null);

  // One entry per required field: true when it is missing or invalid.
  function validateAllFields() {
    const errors = {};
    requiredFields.forEach((field) => {
      if (field === "owner_email") {
        errors[field] = !EMAIL_PATTERN.test(formValues[field]);
      } else {
        errors[field] = formValues[field].trim() === "";
      }
    });
    setValidationError(errors);
    return errors;
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  // Sends the form through the EmailJS template, then resets it and calls onSuccess.
  function sendEmail(event, templateID, onSuccess) {
    event.preventDefault();

    const errors = validateAllFields();
    const isValid = Object.values(errors).every((error) => !error);
    if (!isValid) return;

    setIsLoading(true);
    emailjs
      .sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        templateID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setMessageStatus("success");
        setIsLoading(false);
        setValidationError({});
        formRef.current.reset();
        setFormValues(initialFormState);
        if (onSuccess) onSuccess();
      })
      .catch((error) => {
        console.error("MESSAGE FAILED", error?.text || error?.message || error);
        setMessageStatus("error");
        setIsLoading(false);
      });
  }

  return {
    formRef,
    formValues,
    setFormValues,
    handleInputChange,
    validationError,
    isLoading,
    messageStatus,
    sendEmail,
  };
}
