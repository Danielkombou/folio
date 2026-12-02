"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !EMAIL_RE.test(trimmed)) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent("Hello from your portfolio");
    const body = encodeURIComponent(
      `Hi Daniel,\n\nI found your portfolio and would like to get in touch.\n\nYou can reach me at: ${trimmed}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form className="space-y-3" onSubmit={onSubmit} noValidate>
      {/*
        Input and button share this positioning context so a status
        message below can never shift the button out of the field.
      */}
      <div className="relative space-y-3 sm:space-y-0">
        <label htmlFor="newsletter-email" className="sr-only">
          Your email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="you@example.com"
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby="newsletter-status"
          className="w-full rounded-lg border border-border bg-card px-4 py-3.5 text-sm outline-none transition-colors focus:border-foreground/30 sm:pr-32"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-foreground/80 px-4 py-2.5 text-sm text-background transition-colors hover:bg-foreground sm:absolute sm:right-1.5 sm:top-1/2 sm:w-auto sm:-translate-y-1/2"
        >
          Email me
        </button>
      </div>
      <p
        id="newsletter-status"
        className={`min-h-5 text-sm ${status === "error" ? "text-red-600 dark:text-red-400" : "text-muted"}`}
        role="status"
        aria-live="polite"
      >
        {status === "sent"
          ? "Opening your email client…"
          : status === "error"
            ? "Enter a valid email address."
            : null}
      </p>
    </form>
  );
}
