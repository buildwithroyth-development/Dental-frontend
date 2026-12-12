import { slotsFor } from "@/lib/slots";

/* GET /api/slots?date=YYYY-MM-DD&clinic=egl */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? "";
  const clinic = searchParams.get("clinic") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    return Response.json({ error: "Use a date like 2026-12-20." }, { status: 400 });
  }
  if (!/^[a-z0-9-]{0,30}$/.test(clinic)) {
    return Response.json({ error: "Unknown clinic." }, { status: 400 });
  }
  return Response.json(await slotsFor(date, clinic), { headers: { "Cache-Control": "no-store" } });
}
