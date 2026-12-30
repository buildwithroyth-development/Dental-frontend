"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent, type SyntheticEvent } from "react";
import { useSearchParams } from "next/navigation";
import { clinics, emailHref, site, treatments } from "@/lib/site";
import { check, checkedFields, dateRange, limits, type CheckedField, type Errors } from "./validation";
import { byId, countries, detectCountry, fullNumber, india, readPhone } from "./countries";

const treatmentChoices: [value: string, label: string][] = [
  ...treatments.map((t): [string, string] => [t.id, t.name]),
  ["tourism", "Visiting from another city / country"],
];

type Contact = { phone: string; phoneHref: string; whatsapp: string };

/* Local testing only: set NEXT_PUBLIC_TEST_WHATSAPP (country code and number, digits only)
   in .env.local to receive every request yourself. Production builds ignore it. */
const testNumber = process.env.NODE_ENV === "development" ? process.env.NEXT_PUBLIC_TEST_WHATSAPP : undefined;

type Slot = { time: string; label: string; free: boolean };
type SlotState = { status: "idle" | "loading" | "ready" | "error"; slots: Slot[]; closed?: boolean };

type Defaults = { treatment?: string; clinic?: string; message?: string };

/* A Google Calendar page with the requested time filled in, for the patient to save. The
   title says it is not confirmed yet. Times are written as clinic (India) time. */
function calendarLink(data: FormData, to: Contact) {
  const date = String(data.get("date") ?? "");
  const time = String(data.get("time") ?? "");
  if (!date || !time) return "";
  const start = new Date(`${date}T${time}:00Z`);
  const stamp = (d: Date) => d.toISOString().slice(0, 19).replace(/[-:]/g, "");
  const clinic = clinics.find((c) => c.id === data.get("clinic"));
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: "Awaiting confirmation: dental appointment",
    dates: `${stamp(start)}/${stamp(new Date(start.getTime() + 30 * 60_000))}`,
    ctz: "Asia/Kolkata",
    details: `Requested at Dr. Bobby Thomas Dental & Implant Centre. Not confirmed until the clinic calls you. Clinic phone: ${to.phone}`,
    ...(clinic && { location: clinic.address }),
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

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
const slotLabel = (time: string) => {
  if (!time) return "";
  const h = Number(time.slice(0, 2));
  return `${h % 12 || 12}:${time.slice(3, 5)} ${h < 12 ? "AM" : "PM"}`;
};

const whenLabel = (date: string, time: string) =>
  date && time
    ? `${new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}, ${slotLabel(time)}`
    : "";

function whatsappLink(data: FormData, base: string) {
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const chosen = (list: [string, string][], name: string) => list.find(([v]) => v === value(name))?.[1] ?? "";
  const lines: [string, string][] = [
    ["Name", value("name")],
    ["Phone", fullNumber(value("phone"), byId(value("country")))],
    ["Email", value("email")],
    ["Treatment", chosen(treatmentChoices, "treatment")],
    ["Clinic", chosen(clinics.map((c) => [c.id, c.name]), "clinic")],
    ["Preferred date", value("date")],
    ["Preferred time", slotLabel(value("time"))],
    ["Message", value("message")],
  ];
  const text = ["Appointment request", ...lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  const message = encodeURIComponent(text);
  /* Phones go to the app. Computers go straight to WhatsApp Web, skipping the wa.me
     "Continue to chat" page; a visitor who is not signed in there is asked to link their phone. */
  if (isHandheld()) return `${base}?text=${message}`;
  return `https://web.whatsapp.com/send?phone=${base.split("/").pop()}&text=${message}`;
}

/* the time zone is read once; there is nothing to listen for */
const subscribeNever = () => () => {};

/* iPads, and phones asking for the desktop site, describe themselves as computers,
   so a touch screen as the main pointer counts too */
const isHandheld = () =>
  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || matchMedia("(pointer: coarse)").matches;

export function AppointmentForm({ defaults = {} }: { defaults?: Defaults }) {
  const [sent, setSent] = useState<{ link: string; to: Contact } | null>(null);
  /* whether the chosen time was held in the clinic's calendar */
  const [held, setHeld] = useState<"" | "yes" | "taken">("");
  const to = sent?.to ?? site;
  /* what the popup says. It stays after the form resets, until the patient closes it. */
  const [notice, setNotice] = useState<{ link: string; to: Contact; when: string; calendar: string } | null>(null);
  const popup = useRef<HTMLDialogElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const date = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  /* the prerendered page shows India; the browser then reads the visitor's own country */
  const detected = useSyncExternalStore(subscribeNever, detectCountry, () => india.id);
  const [picked, setPicked] = useState<string>();
  const country = byId(picked ?? detected);
  const [day, setDay] = useState("");
  const [clinicId, setClinicId] = useState(defaults.clinic ?? "");
  const [times, setTimes] = useState<SlotState>({ status: "idle", slots: [] });

  /* raised to read the calendar again: others book while this page stays open */
  const [fresh, setFresh] = useState(0);
  const listed = useRef("");

  useEffect(() => {
    const again = () => { if (document.visibilityState === "visible") setFresh((n) => n + 1); };
    window.addEventListener("focus", again);
    document.addEventListener("visibilitychange", again);
    return () => {
      window.removeEventListener("focus", again);
      document.removeEventListener("visibilitychange", again);
    };
  }, []);

  /* the free times for the chosen day, read from the clinic's calendar */
  useEffect(() => {
    if (!day) {
      listed.current = "";
      return;
    }
    const ctl = new AbortController();
    /* a refresh of the same day swaps the list quietly, so a time already picked stays picked */
    if (listed.current !== `${day}|${clinicId}`) setTimes({ status: "loading", slots: [] });
    listed.current = `${day}|${clinicId}`;
    fetch(`/api/slots?date=${day}&clinic=${encodeURIComponent(clinicId || "magrath")}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { slots: Slot[]; closed?: boolean }) => setTimes({ status: "ready", slots: d.slots, closed: d.closed }))
      .catch((e) => { if (e?.name !== "AbortError") setTimes({ status: "error", slots: [] }); });
    return () => ctl.abort();
  }, [day, clinicId, fresh]);

  /* the date and clinic drive the list of times */
  function track(e: SyntheticEvent<HTMLFormElement>) {
    const input = e.target as HTMLInputElement;
    if (input.name === "date") setDay(input.validity.valid && input.value ? input.value : "");
    if (input.name === "clinic") setClinicId(input.value);
  }

  useEffect(() => {
    /* set in the browser, so the prerendered page does not fix a date */
    Object.assign(date.current!, dateRange());
  }, []);

  useEffect(() => {
    if (sent) success.current?.focus();
  }, [sent]);

  /* declared after the focus above, so the popup takes it and hands it back on closing */
  useEffect(() => {
    if (notice) popup.current?.showModal();
  }, [notice]);

  /* coming back from WhatsApp (another tab or the app) finds a fresh form. If WhatsApp never
     opened, the page never left view, so the message with the manual link stays. */
  useEffect(() => {
    if (!sent) return;
    let left = false;
    const onVisibility = () => {
      if (document.visibilityState === "hidden") left = true;
      else if (left) setSent(null);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [sent]);

  /* every field back to how the page first showed it */
  function clear(form: HTMLFormElement) {
    form.reset();
    setErrors({});
    setDay("");
    setClinicId(defaults.clinic ?? "");
    setPicked(undefined);
  }

  const field = (form: HTMLFormElement, name: CheckedField) =>
    form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;

  /* a field is checked when the visitor leaves it, then on every change while it shows an error */
  function recheck(e: SyntheticEvent<HTMLFormElement>) {
    const input = e.target as HTMLInputElement;
    const name = input.name as CheckedField;
    if (!checkedFields.includes(name)) return;
    /* tabbing past an empty field is not a mistake yet */
    const untouched = !input.value && !input.validity.badInput;
    if (!errors[name] && (e.type !== "blur" || untouched)) return;
    const error = check(input, country);
    setErrors((all) => ({ ...all, [name]: error }));
  }

  /* letters and symbols never appear in the phone box; the cursor stays where the visitor was typing */
  function keepDigits({ currentTarget: input }: ChangeEvent<HTMLInputElement>) {
    const { value, selectionStart } = input;
    const next = readPhone(value, country);
    if (next.country !== country) setPicked(next.country.id);
    if (next.digits === value) return;
    /* counted from the end, because a country code may leave the front of the box */
    const after = value.slice(selectionStart ?? value.length).replace(/\D/g, "").length;
    const cursor = Math.max(0, next.digits.length - after);
    input.value = next.digits;
    input.setSelectionRange(cursor, cursor);
  }

  /* a new country has its own length, so trim the number and check it again */
  function changeCountry({ currentTarget: select }: ChangeEvent<HTMLSelectElement>) {
    const next = byId(select.value);
    setPicked(next.id);
    const input = field(select.form!, "phone");
    input.value = readPhone(input.value, next).digits;
    if (errors.phone) setErrors((all) => ({ ...all, phone: check(input, next) }));
  }

  /* what a checked field needs to announce its error */
  const invalid = (name: CheckedField) =>
    errors[name] ? { "aria-invalid": true, "aria-describedby": `f-${name}-error` } : {};

  const errorFor = (name: CheckedField) =>
    errors[name] ? <p className="error" id={`f-${name}-error`} role="alert">{errors[name]}</p> : null;

  /* Not awaited: WhatsApp has to open straight from the press, and keepalive lets the request
     finish even if the page is left. */
  function hold(data: FormData) {
    setHeld("");
    if (!data.get("date") || !data.get("time")) return;
    const value = (name: string) => String(data.get(name) ?? "").trim();
    fetch("/api/book", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        date: value("date"),
        time: value("time"),
        clinic: value("clinic"),
        name: value("name"),
        phone: fullNumber(value("phone"), byId(value("country"))),
        email: value("email"),
        treatment: treatmentChoices.find(([v]) => v === value("treatment"))?.[1] ?? "",
        message: value("message"),
      }),
    })
      .then((r) => {
        setHeld(r.ok ? "yes" : r.status === 409 ? "taken" : "");
        setFresh((n) => n + 1);
      })
      .catch(() => {});
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found: Errors = Object.fromEntries(checkedFields.map((name) => [name, check(field(form, name), country)]));
    setErrors(found);
    const wrong = checkedFields.find((name) => found[name]);
    if (wrong) {
      field(form, wrong).focus();
      return;
    }
    const data = new FormData(form);
    const to: Contact = clinics.find((c) => c.id === data.get("clinic")) ?? site;
    const link = whatsappLink(data, testNumber ? `https://wa.me/${testNumber}` : to.whatsapp);
    setSent({ link, to });
    setNotice({ link, to, when: whenLabel(String(data.get("date") ?? ""), String(data.get("time") ?? "")), calendar: calendarLink(data, to) });
    hold(data);
    clear(form);
    /* A phone hands the link to the WhatsApp app when it opens in this tab; in a new tab it often
       stays in the browser or is blocked. Computers keep the site open and use a new tab. */
    if (isHandheld()) window.location.assign(link);
    else window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <form className={sent ? "card form sent" : "card form"} noValidate onSubmit={submit} onBlur={recheck} onChange={(e) => { recheck(e); track(e); }}>
      <div className="form-fields form">
        <h2>Request an appointment</h2>
        <p className="form-quote">Dentistry is not expensive. <b>Neglect is.</b></p>
        <p className="sub">Tell us a little about what you need and we will call you to confirm.</p>
        <div className="two">
          <div className="field">
            <label htmlFor="f-name">Full name <span aria-hidden="true">*</span></label>
            <input id="f-name" name="name" maxLength={limits.name} autoComplete="name" required {...invalid("name")} />
            {errorFor("name")}
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone number <span aria-hidden="true">*</span></label>
            <div className="phone-box">
              {/* the box shows the code alone; the list over it names each country */}
              <span className="dial">
                <span aria-hidden="true">{country.dial ? `+${country.dial}` : "Other"}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <select name="country" aria-label="Country code" autoComplete="off" value={country.id} onChange={changeCountry}>
                  {countries.map((c) => <option value={c.id} key={c.id}>{c.dial ? `${c.name} (+${c.dial})` : c.name}</option>)}
                </select>
              </span>
              <input id="f-phone" name="phone" type="tel" autoComplete="tel-national" inputMode="tel" placeholder={country === india ? "10 digits" : country.dial ? "Mobile number" : "Code and number"} onChange={keepDigits} required {...invalid("phone")} />
            </div>
            {errorFor("phone")}
            {country !== india && <p className="hint">Outside India? You can also email <a className="link" href={emailHref}>{site.email}</a></p>}
          </div>
        </div>
        <div className="field">
          <label htmlFor="f-email">Email</label>
          <input id="f-email" name="email" maxLength={limits.email} type="email" autoComplete="email" {...invalid("email")} />
          {errorFor("email")}
        </div>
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
        <div className="field">
          <label htmlFor="f-date">Preferred appointment date</label>
          <input id="f-date" name="date" type="date" ref={date} {...invalid("date")} />
          {errorFor("date")}
        </div>
        <div className="field">
          <label htmlFor="f-time">Preferred time</label>
          <select id="f-time" name="time" disabled={!day || times.status !== "ready" || times.closed || !times.slots.some((t) => t.free)} defaultValue="">
            <option value="">
              {!day ? "Choose a date first"
                : times.status === "loading" ? "Checking the calendar…"
                : times.status === "error" ? "Could not load times, we will call you"
                : times.closed ? "Closed on this day, please pick another"
                : times.slots.some((t) => t.free) ? "Choose a time" : "No free times, please pick another day"}
            </option>
            {times.slots.filter((t) => t.free).map((t) => <option value={t.time} key={t.time}>{t.label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-msg">Message</label>
          <textarea id="f-msg" name="message" maxLength={limits.message} defaultValue={defaults.message} {...invalid("message")} />
          {errorFor("message")}
        </div>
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
        {held === "yes" && <p className="muted">Your time is held until we confirm it by phone.</p>}
        {held === "taken" && <p className="muted">That time has just been taken. We will call you to agree another one.</p>}
        <button type="button" className="btn btn-ghost" onClick={() => setSent(null)}>Book another appointment</button>
      </div>
      <dialog className="sheet notice" ref={popup} aria-labelledby="notice-title">
        {notice && (
          <div className="sheet-inner">
            <h2 id="notice-title">{held === "taken" ? "That time was just taken" : "Your appointment is pending"}</h2>
            <p>
              {held === "yes" ? <><b>{notice.when}</b> is held for you. It is confirmed once our team calls you.</>
                : held === "taken" ? "Our team will call you to agree another time."
                : "It is confirmed once our team calls you."}
            </p>
            <p>
              Please press send in WhatsApp. If it did not open,{" "}
              <a className="link" href={notice.link} target="_blank" rel="noopener noreferrer">open it here</a> or call{" "}
              <a className="link" href={notice.to.phoneHref}>{notice.to.phone}</a>.
            </p>
            {notice.calendar && held !== "taken" && (
              <a className="btn btn-ghost" href={notice.calendar} target="_blank" rel="noopener noreferrer">Add to my calendar</a>
            )}
            <button type="button" className="btn" onClick={() => popup.current?.close()}>Okay</button>
          </div>
        )}
      </dialog>
    </form>
  );
}
