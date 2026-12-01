/* Checks for the appointment form. Each returns the message to show, or "" when the value is fine. */
import { phoneError, type Country } from "./countries";

export const limits = { name: 60, email: 100, message: 500 };

function name(value: string) {
  if (!value) return "Enter your full name.";
  if (!/^[\p{L}\p{M} .'’-]+$/u.test(value)) return "Use letters only in your name.";
  if ((value.match(/\p{L}/gu)?.length ?? 0) < 2) return "Enter at least two letters.";
  return "";
}

function email(value: string) {
  if (!value) return "";
  const valid = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(value);
  return valid ? "" : "Enter an email address like name@example.com.";
}

/* a date as the date input writes it (YYYY-MM-DD), in the visitor's own time zone */
const isoDay = (day: Date) => new Date(day.getTime() - day.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

/** Appointments can be requested from today up to a year ahead. */
export function dateRange() {
  const last = new Date();
  last.setFullYear(last.getFullYear() + 1);
  return { min: isoDay(new Date()), max: isoDay(last) };
}

function date(value: string) {
  if (!value) return "";
  const { min, max } = dateRange();
  if (value < min) return "Choose today or a later date.";
  if (value > max) return "Choose a date within the next year.";
  return "";
}

function message(value: string) {
  return value.length <= limits.message ? "" : `Keep your message within ${limits.message} characters.`;
}

const rules = { name, phone: phoneError, email, date, message };

export type CheckedField = keyof typeof rules;
export type Errors = Partial<Record<CheckedField, string>>;

/** In the order they appear on the form. */
export const checkedFields = Object.keys(rules) as CheckedField[];

export function check(input: HTMLInputElement | HTMLTextAreaElement, country: Country) {
  /* a half-typed date has an empty value, so ask the browser */
  if (input.validity.badInput) return input.name === "email" ? email(input.value) : "Enter the complete date.";
  return rules[input.name as CheckedField](input.value.trim(), country);
}
