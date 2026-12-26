"use server";

import { interestOptions } from "@/content/site";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const interest = String(formData.get("interest") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email.";
  if (!interest || !interestOptions.includes(interest as (typeof interestOptions)[number])) {
    errors.interest = "Please choose an interest.";
  }
  if (!message) errors.message = "Please enter a message.";
  if (phone && phone.length < 7) errors.phone = "Please enter a valid phone number or leave it blank.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, message: "Please correct the highlighted fields.", errors };
  }

  return {
    ok: true,
    message:
      "Thank you. Your inquiry was received on this website. For a faster public reply, message @aarogyasampada360 on Instagram.",
  };
}
