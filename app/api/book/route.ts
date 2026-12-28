import { addPending } from "@/lib/slots";

/* POST /api/book: hold a slot in the clinic's calendar.
   The limits are kept in memory, so they are per server instance: they slow a nuisance down,
   they do not stop a determined one. */
const WINDOW = 60 * 60_000;
const PER_VISITOR = 3;
const OVERALL = 30;
let recent: { who: string; when: number }[] = [];

function tooMany(who: string) {
  const now = Date.now();
  recent = recent.filter((r) => now - r.when < WINDOW);
  if (recent.length >= OVERALL || recent.filter((r) => r.who === who).length >= PER_VISITOR) return true;
  recent.push({ who, when: now });
  return false;
}

const fail = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request) {
  /* only this site's own form */
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) return fail(403, "Not allowed.");

  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const text = (key: string, max: number) => String(body?.[key] ?? "").replace(/[<>]/g, "").trim().slice(0, max);
  const booking = {
    date: text("date", 10),
    time: text("time", 5),
    clinic: text("clinic", 30),
    name: text("name", 60),
    phone: text("phone", 20),
    email: text("email", 100),
    treatment: text("treatment", 80),
    message: text("message", 500),
  };
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(booking.date) || Number.isNaN(Date.parse(booking.date)) ||
    !/^\d{2}:\d{2}$/.test(booking.time) || !/^[a-z0-9-]{0,30}$/.test(booking.clinic) ||
    booking.name.length < 2 || !/^\+?[\d ]{7,19}$/.test(booking.phone) ||
    Date.parse(booking.date) > Date.now() + 366 * 24 * 60 * 60_000
  ) return fail(400, "Check the details and try again.");

  if (tooMany(request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) {
    return fail(429, "Too many requests. Please call the clinic.");
  }

  try {
    const result = await addPending({ ...booking, clinic: booking.clinic || "egl" });
    if (result.ok) return Response.json({ held: true });
    return result.reason === "taken" ? fail(409, "That time has just been taken.") : fail(503, "Could not hold the time.");
  } catch (error) {
    console.error(error);
    return fail(503, "Could not hold the time.");
  }
}
