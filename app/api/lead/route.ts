import { ALLOWED_TYPES, MAX_FILES, MAX_TOTAL_BYTES, SERVICES, deliverLead, type Lead, type LeadFile, type Service } from "../../lib/intake";

const clean = (v: FormDataEntryValue | null, max: number) =>
  (typeof v === "string" ? v : "").replace(/\s+/g, " ").trim().slice(0, max);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Пастка для ботів: приховане поле має лишатися порожнім.
  if (clean(form.get("company_site"), 200)) return Response.json({ ok: true });

  const service = clean(form.get("service"), 20) as Service;
  const venue = clean(form.get("venue"), 120);
  const city = clean(form.get("city"), 80);
  const whatsapp = clean(form.get("whatsapp"), 30);
  if (!SERVICES.includes(service) || !venue || !city || !/^\+?[\d\s().-]{7,25}$/.test(whatsapp)) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const files: LeadFile[] = [];
  let total = 0;
  for (const entry of form.getAll("files").slice(0, MAX_FILES)) {
    if (typeof entry === "string" || entry.size === 0) continue;
    if (!ALLOWED_TYPES.includes(entry.type)) return Response.json({ ok: false, error: "file_type" }, { status: 400 });
    total += entry.size;
    if (total > MAX_TOTAL_BYTES) return Response.json({ ok: false, error: "file_size" }, { status: 413 });
    files.push({ name: entry.name.slice(0, 100) || "menu", type: entry.type, data: Buffer.from(await entry.arrayBuffer()) });
  }

  const now = new Date();
  const lead: Lead = {
    id: `K-${now.toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    createdAt: now.toISOString(),
    service,
    venue,
    city,
    whatsapp,
    note: clean(form.get("note"), 500),
    lang: clean(form.get("lang"), 5) || "en",
    source: new URL(request.url).host,
    files,
  };

  const { delivered, configured } = await deliverLead(lead);
  if (!delivered) {
    return Response.json({ ok: false, error: configured ? "delivery_failed" : "not_configured" }, { status: 503 });
  }
  return Response.json({ ok: true, id: lead.id });
}
