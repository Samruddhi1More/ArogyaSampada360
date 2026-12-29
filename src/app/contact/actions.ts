"use server";

import { interestOptions } from "@/content/site";

export type ContactState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  values?: {
    name: string;
    email: string;
    phone: string;
    interest: string;
    message: string;
  };
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  if (!/^\+?[\d\s()-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 13;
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
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!isValidPhone(phone)) errors.phone = "Please enter a valid phone number.";
  if (!interest || !interestOptions.includes(interest as (typeof interestOptions)[number])) {
    errors.interest = "Please choose an interest.";
  }
  if (interest === "Other" && !message) errors.message = "Please enter a message.";

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please correct the highlighted fields.",
      errors,
      values: { name, email, phone, interest, message },
    };
  }

  return {
    ok: true,
    message:
      "Thank you. Your inquiry was received. You can also call 7756892775 or email team@aarogyasampada360.com.",
  };
}
