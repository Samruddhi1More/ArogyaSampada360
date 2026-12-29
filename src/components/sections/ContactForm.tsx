"use client";

import { useActionState, useState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";
import { interestOptions } from "@/content/site";

const initialState: ContactState = { ok: false, message: "" };

function fieldClass(error: string | undefined, sizing = "h-12") {
  return `mt-2 w-full rounded-2xl border bg-white px-4 text-base ${sizing} ${error ? "border-maroon" : "border-line"}`;
}

function fieldA11y(field: string, error: string | undefined) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${field}-error` : undefined,
  };
}

function FieldError({ field, error }: { field: string; error?: string }) {
  return error ? (
    <p id={`${field}-error`} className="mt-1 text-sm text-maroon">
      {error}
    </p>
  ) : null;
}

export function ContactForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, action, pending] = useActionState(submitContact, initialState);
  const [interest, setInterest] = useState(defaultInterest);
  const errors = state.errors ?? {};
  const values = state.values;
  const messageRequired = interest === "Other";

  if (state.ok) {
    return (
      <div className="rounded-3xl bg-forest p-8 text-white">
        <h2 className="font-display text-3xl">Inquiry received</h2>
        <p className="mt-4 text-white/85">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="space-y-5 rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-28"
    >
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-forest">
          Full name
        </label>
        <input
          id="name"
          name="name"
          required
          defaultValue={values?.name}
          className={fieldClass(errors.name)}
          {...fieldA11y("name", errors.name)}
        />
        <FieldError field="name" error={errors.name} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-semibold text-forest">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={values?.email}
          className={fieldClass(errors.email)}
          {...fieldA11y("email", errors.email)}
        />
        <FieldError field="email" error={errors.email} />
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-forest">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          defaultValue={values?.phone}
          className={fieldClass(errors.phone)}
          {...fieldA11y("phone", errors.phone)}
        />
        <FieldError field="phone" error={errors.phone} />
      </div>
      <div>
        <label htmlFor="interest" className="text-sm font-semibold text-forest">
          Interest
        </label>
        <select
          key={values?.interest ?? defaultInterest}
          id="interest"
          name="interest"
          required
          defaultValue={values?.interest ?? defaultInterest}
          onChange={(event) => setInterest(event.target.value)}
          className={fieldClass(errors.interest)}
          {...fieldA11y("interest", errors.interest)}
        >
          <option value="">Select an interest</option>
          {interestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <FieldError field="interest" error={errors.interest} />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-forest">
          Message
          {messageRequired ? null : <span className="font-normal text-muted"> (optional)</span>}
        </label>
        <textarea
          id="message"
          name="message"
          required={messageRequired}
          rows={5}
          defaultValue={values?.message}
          className={fieldClass(errors.message, "py-3")}
          {...fieldA11y("message", errors.message)}
        />
        <FieldError field="message" error={errors.message} />
      </div>
      <p className="text-xs text-muted">
        By sending this form you agree to the{" "}
        <a href="/privacy" className="underline">
          Privacy Policy
        </a>
        .
      </p>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-wellness disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send inquiry"}
      </button>
      {state.message && !state.ok ? (
        <p role="alert" className="text-sm text-maroon">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
