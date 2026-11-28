"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { clinics, site, treatments } from "@/lib/site";

const treatmentChoices: [value: string, label: string][] = [
  ...treatments.map((t): [string, string] => [t.id, t.name]),
  ["pre-wedding", "Pre-Wedding Smile Consultation"],
  ["tourism", "Visiting from another city / country"],
];

type Contact = { phone: string; phoneHref: string; whatsapp: string };

type Defaults = { treatment?: string; clinic?: string; message?: string };

/** The appointment form, pre-filled from the link that led here (?treatment, ?clinic or ?role). */
export function AppointmentFormFromLink() {
  const query = useSearchParams();
  const role = query.get("role");
  const defaults: Defaults = {
    treatment: query.get("treatment") ?? "",
    clinic: query.get("clinic") ?? "",
    message: role ? `Career enquiry: ${role.replace(/-/g, " ")}` : "",
  };
  return <AppointmentForm defaults={defaults} key={query.toString()} />;
}

/* There is no booking server yet, so the details are handed to the clinic's WhatsApp
   as a ready-written message. Nothing is sent until the patient presses send there.
   The chosen clinic receives it; with no preference it goes to the main number. */
function whatsappLink(data: FormData, base: string) {
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const chosen = (list: [string, string][], name: string) => list.find(([v]) => v === value(name))?.[1] ?? "";
  const lines: [string, string][] = [
    ["Name", value("name")],
    ["Phone", value("phone")],
    ["Email", value("email")],
    ["Treatment", chosen(treatmentChoices, "treatment")],
    ["Clinic", chosen(clinics.map((c) => [c.id, c.name]), "clinic")],
    ["Preferred date", value("date")],
    ["Message", value("message")],
  ];
  const text = ["Appointment request", ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function AppointmentForm({ defaults = {} }: { defaults?: Defaults }) {
  const [sent, setSent] = useState<{ link: string; to: Contact } | null>(null);
  const to = sent?.to ?? site;
  const success = useRef<HTMLDivElement>(null);
  const date = useRef<HTMLInputElement>(null);

  useEffect(() => {
    /* set in the browser, so the prerendered page does not fix a date */
    const now = new Date();
    date.current!.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }, []);

  useEffect(() => {
    if (sent) success.current?.focus();
  }, [sent]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const required = Array.from(form.querySelectorAll<HTMLInputElement>("[required]"));
    required.forEach((field) => field.removeAttribute("aria-invalid"));
    const missing = required.find((field) => !field.value.trim());
    if (missing) {
      missing.setAttribute("aria-invalid", "true");
      missing.focus();
      return;
    }
    const data = new FormData(form);
    const to: Contact = clinics.find((c) => c.id === data.get("clinic")) ?? site;
    const link = whatsappLink(data, to.whatsapp);
    window.open(link, "_blank", "noopener,noreferrer");
    setSent({ link, to });
  }

  return (
    <form className={sent ? "card form sent" : "card form"} noValidate onSubmit={submit}>
      <div className="form-fields form">
        <h2>Request an appointment</h2>
        <p className="sub">Tell us a little about what you need and we will call you to confirm.</p>
        <div className="two">
          <div className="field"><label htmlFor="f-name">Full name</label><input id="f-name" name="name" autoComplete="name" required /></div>
          <div className="field"><label htmlFor="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required /></div>
        </div>
        <div className="field"><label htmlFor="f-email">Email</label><input id="f-email" name="email" type="email" autoComplete="email" /></div>
        <div className="two">
          <div className="field">
            <label htmlFor="f-treat">Interested treatment</label>
            <select id="f-treat" name="treatment" defaultValue={defaults.treatment}>
              <option value="">Not sure yet</option>
              {treatmentChoices.map(([value, label]) => <option value={value} key={value}>{label}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-clinic">Preferred clinic</label>
            <select id="f-clinic" name="clinic" defaultValue={defaults.clinic}>
              <option value="">No preference</option>
              {clinics.map((c) => <option value={c.id} key={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="field"><label htmlFor="f-date">Preferred appointment date</label><input id="f-date" name="date" type="date" ref={date} /></div>
        <div className="field"><label htmlFor="f-msg">Message</label><textarea id="f-msg" name="message" defaultValue={defaults.message} /></div>
        <button className="btn" type="submit">Book a consultation <span className="arrow" aria-hidden="true">→</span></button>
        <p className="mock">Your request opens in WhatsApp, ready to send.</p>
      </div>
      <div className="form-success done" role="status" aria-live="polite" tabIndex={-1} ref={success}>
        <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" /><path pathLength="1" d="M20 33l8 8 16-17" /></svg>
        <h2>One last step.</h2>
        <p className="muted">
          Press send in WhatsApp and our team will call you to confirm your appointment. If WhatsApp did not open,{" "}
          <a className="link" href={sent?.link ?? to.whatsapp} target="_blank" rel="noopener noreferrer">open it here</a> or call{" "}
          <a className="link" href={to.phoneHref}>{to.phone}</a>.
        </p>
      </div>
    </form>
  );
}
