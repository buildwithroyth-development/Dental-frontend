/* Appointment slots for one day, and pending bookings. Server only.
   Free/busy is read from the clinic's Google Calendar with a service account, so only
   "busy or free" ever leaves Google: no patient names or event details are fetched.
   With no credentials set, every slot inside opening hours is offered. */
import { createSign } from "node:crypto";

/* Hours from the clinic's content document: Monday to Saturday, 10:00 AM to 7:30 PM. The lunch break is still unconfirmed. */
export const hours = { open: "10:00", close: "19:30", lunch: ["13:00", "14:00"], slotMinutes: 30, closedDays: [0] as number[] };

/* India has no daylight saving, so the offset is fixed */
const OFFSET = "+05:30";
const NOTICE_MINUTES = 60;

export type Slot = { time: string; label: string; free: boolean };
export type SlotsResult = { slots: Slot[]; source: "calendar" | "hours"; closed?: boolean };

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const label = (m: number) => {
  const h = Math.floor(m / 60);
  return `${h % 12 || 12}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const at = (date: string, m: number) => new Date(`${date}T${hhmm(m)}:00${OFFSET}`);

/** The calendar to read for a clinic: its own, or the shared one. */
function calendarId(clinic: string) {
  const own = process.env[`GOOGLE_CALENDAR_ID_${clinic.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`];
  return own || process.env.GOOGLE_CALENDAR_ID || "";
}

let token: { value: string; expires: number } | undefined;

async function accessToken(): Promise<string | null> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!email || !key) return null;
  if (token && token.expires > Date.now() + 60_000) return token.value;
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: email,
    scope: "https://www.googleapis.com/auth/calendar.freebusy https://www.googleapis.com/auth/calendar.events",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  })}`;
  const assertion = `${unsigned}.${createSign("RSA-SHA256").update(unsigned).sign(key, "base64url")}`;
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!res.ok) throw new Error(`Google token request failed (${res.status})`);
  const json = (await res.json()) as { access_token: string; expires_in: number };
  token = { value: json.access_token, expires: Date.now() + json.expires_in * 1000 };
  return token.value;
}

async function busyPeriods(date: string, id: string): Promise<[number, number][] | null> {
  const bearer = await accessToken();
  if (!bearer || !id) return null;
  const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      timeMin: at(date, 0).toISOString(),
      timeMax: new Date(at(date, 0).getTime() + 24 * 3600_000).toISOString(),
      timeZone: "Asia/Kolkata",
      items: [{ id }],
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google free/busy request failed (${res.status})`);
  const json = (await res.json()) as { calendars?: Record<string, { busy?: { start: string; end: string }[]; errors?: { reason: string }[] }> };
  const calendar = json.calendars?.[id];
  /* a wrong ID or an unshared calendar still answers 200, with the problem listed here */
  if (!calendar || calendar.errors?.length) {
    throw new Error(`Google could not read the calendar ${id}: ${calendar?.errors?.map((e) => e.reason).join(", ") ?? "no answer"}`);
  }
  return (calendar.busy ?? []).map((b) => [Date.parse(b.start), Date.parse(b.end)]);
}

export async function slotsFor(date: string, clinic: string): Promise<SlotsResult> {
  const day = new Date(`${date}T12:00:00${OFFSET}`).getUTCDay();
  if (hours.closedDays.includes(day)) return { slots: [], source: "hours", closed: true };

  let busy: [number, number][] | null = null;
  try {
    busy = await busyPeriods(date, calendarId(clinic));
  } catch (error) {
    /* a Google outage must not stop patients booking: fall back to opening hours */
    console.error(error);
  }

  const earliest = Date.now() + NOTICE_MINUTES * 60_000;
  const slots: Slot[] = [];
  for (let m = toMinutes(hours.open); m + hours.slotMinutes <= toMinutes(hours.close); m += hours.slotMinutes) {
    if (m < toMinutes(hours.lunch[1]) && m + hours.slotMinutes > toMinutes(hours.lunch[0])) continue;
    const start = at(date, m).getTime();
    const end = start + hours.slotMinutes * 60_000;
    const taken = busy?.some(([a, b]) => start < b && end > a) ?? false;
    slots.push({ time: hhmm(m), label: label(m), free: start >= earliest && !taken });
  }
  return { slots, source: busy ? "calendar" : "hours" };
}

export type Booking = { date: string; time: string; clinic: string; name: string; phone: string; email: string; treatment: string; message: string };
export type BookingResult = { ok: true; id: string } | { ok: false; reason: "taken" | "unavailable" };

/** Holds the slot with a tentative "Pending" event, for staff to confirm by phone or delete.
    Needs the calendar shared with the service account as "Make changes to events". */
export async function addPending(booking: Booking): Promise<BookingResult> {
  /* no preference goes to the main line's clinic, which also receives the WhatsApp message */
  const clinic = booking.clinic || "magrath";
  const id = calendarId(clinic);
  const bearer = await accessToken();
  if (!bearer || !id) return { ok: false, reason: "unavailable" };

  /* the list the patient chose from may be old by now */
  const { slots, source } = await slotsFor(booking.date, clinic);
  if (source !== "calendar") return { ok: false, reason: "unavailable" };
  if (!slots.some((slot) => slot.time === booking.time && slot.free)) return { ok: false, reason: "taken" };

  const start = at(booking.date, toMinutes(booking.time));
  const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(id)}/events`, {
    method: "POST",
    headers: { Authorization: `Bearer ${bearer}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      summary: `Pending: ${booking.name}, ${booking.phone}`,
      description: [
        "Requested on the website. Call to confirm, or delete to free the slot.",
        booking.email && `Email: ${booking.email}`,
        booking.treatment && `Treatment: ${booking.treatment}`,
        `Clinic: ${booking.clinic || "no preference"}`,
        booking.message && `Message: ${booking.message}`,
      ].filter(Boolean).join("\n"),
      start: { dateTime: start.toISOString(), timeZone: "Asia/Kolkata" },
      end: { dateTime: new Date(start.getTime() + hours.slotMinutes * 60_000).toISOString(), timeZone: "Asia/Kolkata" },
      status: "tentative",
    }),
    cache: "no-store",
  });
  if (!res.ok) {
    console.error(`Google did not add the booking (${res.status}): ${await res.text()}`);
    return { ok: false, reason: "unavailable" };
  }
  return { ok: true, id: ((await res.json()) as { id: string }).id };
}
