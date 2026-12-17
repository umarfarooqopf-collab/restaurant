"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import { Field, FormStatus, Honeypot } from "@/components/forms/Field";
import styles from "./Form.module.css";

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initialFormState);
  const err = state.fieldErrors ?? {};
  const v = state.values ?? {};
  const aria = (name: string) => (err[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});

  if (state.status === "success") {
    return (
      <div className={styles.form}>
        <FormStatus status={state.status} message={state.message} />
      </div>
    );
  }

  return (
    <form action={action} className={styles.form} noValidate>
      <div className={styles.grid}>
        <Field label="Name" name="name" error={err.name}>
          <input id="name" name="name" defaultValue={v.name} type="text" autoComplete="name" required className={styles.input} {...aria("name")} />
        </Field>
        <Field label="Email" name="email" error={err.email}>
          <input id="email" name="email" defaultValue={v.email} type="email" autoComplete="email" required className={styles.input} {...aria("email")} />
        </Field>
        <Field label="Subject" name="subject" optional full>
          <input id="subject" name="subject" defaultValue={v.subject} type="text" className={styles.input} />
        </Field>
        <Field label="Message" name="message" error={err.message} full>
          <textarea id="message" name="message" defaultValue={v.message} rows={6} required className={styles.input} {...aria("message")} />
        </Field>
      </div>
      <Honeypot />
      <FormStatus status={state.status} message={state.message} />
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
