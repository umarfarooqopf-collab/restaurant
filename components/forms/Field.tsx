import type { ReactNode } from "react";
import styles from "./Form.module.css";

type Props = {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  full?: boolean;
  children: ReactNode;
};

/** Label + control + error message wrapper */
export function Field({ label, name, error, optional, full, children }: Props) {
  return (
    <div className={`${styles.field} ${full ? styles.full : ""} ${error ? styles.hasError : ""}`}>
      <label htmlFor={name} className={styles.label}>
        {label}
        {optional && <span className={styles.optional}> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden field that only bots fill in */
export function Honeypot() {
  return (
    <div aria-hidden="true" className={styles.honeypot}>
      <label htmlFor="company">Company</label>
      <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormStatus({ status, message }: { status: string; message?: string }) {
  if (!message || status === "idle") return null;
  return (
    <p role="status" className={`${styles.status} ${status === "success" ? styles.success : styles.failure}`}>
      {message}
    </p>
  );
}
