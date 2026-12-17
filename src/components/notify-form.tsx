"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import styles from "./notify-form.module.css";

type Status = { text: string; bad?: boolean };

export function NotifyForm() {
  const id = useId();
  const [status, setStatus] = useState<Status>({ text: "" });
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = form.elements.namedItem("email") as HTMLInputElement;

    if (!email.validity.valid) {
      setStatus({ text: "Enter an email address like you@example.com.", bad: true });
      email.focus();
      return;
    }

    setBusy(true);
    setStatus({ text: "Adding you…" });
    try {
      const response = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.value }),
      });
      if (response.ok) {
        form.reset();
        setStatus({ text: "You’re on the list. We’ll email you when we open." });
      } else {
        const { error } = (await response.json()) as { error: string };
        setStatus({ text: error, bad: true });
      }
    } catch {
      setStatus({ text: "That didn’t go through. Please try again.", bad: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.root}>
      <form className={styles.form} onSubmit={submit} noValidate>
        <label className="srOnly" htmlFor={id}>
          Email address
        </label>
        <input
          id={id}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Your email"
          required
          aria-describedby={`${id}-status`}
        />
        <button className="btn" type="submit" disabled={busy}>
          Notify me <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>
      <p id={`${id}-status`} role="status" className={styles.status} data-bad={status.bad || undefined}>
        {status.text}
      </p>
    </div>
  );
}
