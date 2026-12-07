"use client";

import { useRef, useState, type FormEvent } from "react";
import { validateContact, type ContactErrors, type ContactValues } from "./contact-validation";
import styles from "./contact.module.css";

const initialValues: ContactValues = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [feedback, setFeedback] = useState("");
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function update<K extends keyof ContactValues>(key: K, value: ContactValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setFeedback("");
    setSuccess(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setFeedback("Please check the highlighted fields and try again.");
      const firstInvalid = Object.keys(nextErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // This demonstration form intentionally does not send or retain the entered values.
    setValues(initialValues);
    setErrors({});
    setSuccess(true);
    setFeedback("Thanks for trying the demo. This form is not connected, so no message was sent or stored.");
  }

  return (
    <form ref={formRef} className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.formTop}><p className={styles.eyebrow}><i /> SEND A DEMO MESSAGE</p><span>ALL FIELDS REQUIRED</span></div>
      <div className={styles.fieldGrid}>
        <label className={styles.field} htmlFor="contact-name"><span>Your name <b>*</b></span><input id="contact-name" name="name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />{errors.name && <small id="contact-name-error">{errors.name}</small>}</label>
        <label className={styles.field} htmlFor="contact-email"><span>Email address <b>*</b></span><input id="contact-email" name="email" type="email" autoComplete="email" value={values.email} onChange={(event) => update("email", event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />{errors.email && <small id="contact-email-error">{errors.email}</small>}</label>
        <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="contact-subject"><span>Subject <b>*</b></span><input id="contact-subject" name="subject" value={values.subject} onChange={(event) => update("subject", event.target.value)} placeholder="What would you like to talk about?" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "contact-subject-error" : undefined} />{errors.subject && <small id="contact-subject-error">{errors.subject}</small>}</label>
        <label className={`${styles.field} ${styles.fieldWide}`} htmlFor="contact-message"><span>Your message <b>*</b></span><textarea id="contact-message" name="message" rows={5} maxLength={1200} value={values.message} onChange={(event) => update("message", event.target.value)} placeholder="Write your message here…" aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"} />{errors.message ? <small id="contact-message-error">{errors.message}</small> : <small id="contact-message-hint" className={styles.charCount}>{values.message.length}/1200</small>}</label>
      </div>
      <div className={styles.submitRow}>
        <button type="submit" className={styles.submitButton}>Preview demo message <span aria-hidden="true">↗</span></button>
        <p>This form is not connected to the restaurant.</p>
      </div>
      {feedback && <p className={success ? styles.successMessage : styles.errorMessage} role={success ? "status" : "alert"} aria-live="polite">{feedback}</p>}
    </form>
  );
}
