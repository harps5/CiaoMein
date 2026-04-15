"use client";

import { useState, FormEvent } from "react";
import { BUSINESS } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(BUSINESS.formspreeContact, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Form submission failed");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        "We couldn't send your message. Please try again or call us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <h3 className="text-2xl">Thanks for reaching out!</h3>
        <p className="mt-2 text-charcoal/70">
          We'll get back to you as soon as we can. For urgent questions,
          please call us at{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-brand">
            {BUSINESS.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card space-y-5 p-6 sm:p-8"
      noValidate
    >
      <div>
        <label htmlFor="contact-name" className="label">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="field"
          placeholder="Your name"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="label">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="label">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="How can we help?"
        />
      </div>
      {status === "error" && errorMsg && (
        <p className="rounded-lg bg-brand/10 px-4 py-3 text-sm text-brand-700" role="alert">
          {errorMsg}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
