"use client";

import { useState } from "react";
import { CheckCircle, Phone } from "@phosphor-icons/react";
import { submitQuote } from "@/lib/ghl";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), "Not Sure"];

export function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    service: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    // Optimistic: show success immediately, reconcile on failure.
    const result = await submitQuote(form);
    setStatus(result.ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div
        data-quote-form
        className="rounded-[10px] border border-line bg-paper p-8 text-center [box-shadow:var(--shadow-warm)]"
      >
        <CheckCircle
          weight="fill"
          size={56}
          className="mx-auto text-go"
          aria-hidden
        />
        <h2 className="mt-4 text-2xl">You're all set.</h2>
        <p className="mt-2 text-ink-600">
          Got it — expect a text from {SITE.phoneDisplay} shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      data-quote-form
      onSubmit={handleSubmit}
      className="rounded-[10px] border border-line bg-paper p-6 [box-shadow:var(--shadow-warm)] md:p-8"
      noValidate
    >
      <div className="space-y-4">
        <Field label="Name" htmlFor="qf-name">
          <input
            id="qf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Phone" htmlFor="qf-phone">
          <input
            id="qf-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Address" htmlFor="qf-address">
          <input
            id="qf-address"
            name="address"
            type="text"
            required
            autoComplete="street-address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className={inputClass}
          />
        </Field>
        <Field label="Service" htmlFor="qf-service">
          <select
            id="qf-service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            <option value="" disabled>
              Select a service
            </option>
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-red px-5 py-4 font-display text-lg font-bold uppercase tracking-[0.03em] text-paper transition-colors hover:bg-red-700 active:translate-y-px disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Send My Free Quote →"}
      </button>

      {status === "error" && (
        <div className="mt-4 rounded-[6px] border border-red bg-red-50 p-4 text-sm text-ink">
          <p className="font-semibold">Something went wrong sending that.</p>
          <p className="mt-1">
            Please call or text us directly at{" "}
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1 font-semibold text-red"
            >
              <Phone weight="bold" size={14} />
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      )}

      <p className="mt-4 text-[0.8125rem] text-ink-600">
        We reply by text within the hour during business hours.
      </p>
    </form>
  );
}

const inputClass =
  "w-full rounded-[6px] border border-line bg-paper px-4 py-3 text-ink outline-none transition-shadow focus:border-red focus:ring-4 focus:ring-red-50";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block font-sans text-sm font-semibold text-ink"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
