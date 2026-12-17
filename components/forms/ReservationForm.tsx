"use client";

import { useActionState } from "react";
import { submitReservation } from "@/app/actions";
import { initialFormState } from "@/lib/form-state";
import { formatTime } from "@/lib/format";
import { Field, FormStatus, Honeypot } from "@/components/forms/Field";
import styles from "./Form.module.css";

type Props = { timeSlots: string[]; maxGuests: number };

export function ReservationForm({ timeSlots, maxGuests }: Props) {
  const [state, action, pending] = useActionState(submitReservation, initialFormState);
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
        <Field label="Phone" name="phone" error={err.phone}>
          <input id="phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" required className={styles.input} {...aria("phone")} />
        </Field>
        <Field label="Email" name="email" error={err.email} full>
          <input id="email" name="email" defaultValue={v.email} type="email" autoComplete="email" required className={styles.input} {...aria("email")} />
        </Field>
        <Field label="Date" name="date" error={err.date}>
          <input id="date" name="date" defaultValue={v.date} type="date" required className={styles.input} {...aria("date")} />
        </Field>
        <Field label="Time" name="time" error={err.time}>
          <select id="time" name="time" required defaultValue={v.time ?? ""} className={styles.input} {...aria("time")}>
            <option value="" disabled>
              Choose a time
            </option>
            {timeSlots.map((t) => (
              <option key={t} value={t}>
                {formatTime(t)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Guests" name="guests" error={err.guests}>
          <select id="guests" name="guests" required defaultValue={v.guests ?? "2"} className={styles.input} {...aria("guests")}>
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Special requests" name="notes" optional full>
          <textarea id="notes" name="notes" defaultValue={v.notes} rows={4} className={styles.input} />
        </Field>
      </div>
      <Honeypot />
      <FormStatus status={state.status} message={state.message} />
      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Sending…" : "Request booking"}
      </button>
    </form>
  );
}
