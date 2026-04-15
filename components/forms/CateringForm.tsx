"use client";

import { useState, FormEvent } from "react";
import { BUSINESS } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

export function CateringForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMsg(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(BUSINESS.formspreeCatering, {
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
        "We couldn't send your inquiry. Please try again or call us directly.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="card p-8 text-center">
        <h3 className="text-2xl">Thanks — inquiry received!</h3>
        <p className="mt-2 text-charcoal/70">
          We'll review your event details and reply with availability and a
          quote. For time-sensitive events, call us at{" "}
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
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cat-name" className="label">
            Name
          </label>
          <input
            id="cat-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="field"
          />
        </div>
        <div>
          <label htmlFor="cat-phone" className="label">
            Phone
          </label>
          <input
            id="cat-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className="field"
          />
        </div>
      </div>
      <div>
        <label htmlFor="cat-email" className="label">
          Email
        </label>
        <input
          id="cat-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="field"
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cat-date" className="label">
            Event date
          </label>
          <input
            id="cat-date"
            name="event_date"
            type="date"
            required
            className="field"
          />
        </div>
        <div>
          <label htmlFor="cat-guests" className="label">
            Estimated guests
          </label>
          <input
            id="cat-guests"
            name="guests"
            type="number"
            inputMode="numeric"
            min={1}
            required
            className="field"
            placeholder="e.g. 25"
          />
        </div>
      </div>
      <div>
        <label htmlFor="cat-message" className="label">
          Event details
        </label>
        <textarea
          id="cat-message"
          name="message"
          required
          rows={5}
          className="field resize-y"
          placeholder="Tell us about the occasion, preferred menu, dietary needs, and pickup or delivery."
        />
      </div>
      {status === "error" && errorMsg && (
        <p
          className="rounded-lg bg-brand/10 px-4 py-3 text-sm text-brand-700"
          role="alert"
        >
          {errorMsg}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Request a quote"}
      </button>
    </form>
  );
}
