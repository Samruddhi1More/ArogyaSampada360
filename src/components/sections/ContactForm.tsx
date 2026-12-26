"use client";

import { useActionState } from "react";
import { submitContact, type ContactState } from "@/app/contact/actions";
import { interestOptions } from "@/content/site";

const initialState: ContactState = { ok: false, message: "" };

export function ContactForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [state, action, pending] = useActionState(submitContact, initialState);

  return (
    <form action={action} className="space-y-4 rounded-3xl border border-line bg-white p-6">
      <div>
        <label htmlFor="name" className="text-sm font-semibold text-forest">
          Full name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3"
        />
        {state.errors?.name ? <p className="mt-1 text-sm text-maroon">{state.errors.name}</p> : null}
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
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3"
        />
        {state.errors?.email ? <p className="mt-1 text-sm text-maroon">{state.errors.email}</p> : null}
      </div>
      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-forest">
          Phone <span className="font-normal text-muted">(optional)</span>
        </label>
        <input id="phone" name="phone" className="mt-2 w-full rounded-2xl border border-line px-4 py-3" />
        {state.errors?.phone ? <p className="mt-1 text-sm text-maroon">{state.errors.phone}</p> : null}
      </div>
      <div>
        <label htmlFor="interest" className="text-sm font-semibold text-forest">
          Interest
        </label>
        <select
          id="interest"
          name="interest"
          required
          defaultValue={defaultInterest}
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3"
        >
          <option value="">Select an option</option>
          {interestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {state.errors?.interest ? (
          <p className="mt-1 text-sm text-maroon">{state.errors.interest}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-semibold text-forest">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full rounded-2xl border border-line px-4 py-3"
        />
        {state.errors?.message ? (
          <p className="mt-1 text-sm text-maroon">{state.errors.message}</p>
        ) : null}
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
      {state.message ? (
        <p className={`text-sm ${state.ok ? "text-forest" : "text-maroon"}`}>{state.message}</p>
      ) : null}
    </form>
  );
}
