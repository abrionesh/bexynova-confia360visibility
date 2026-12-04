import { createServerFn } from "@tanstack/react-start";
import { SECTORS, dossierKey, type LookupSignals, type SectorId, type WebDossier, type WebSource } from "@/lib/visibility/model";

const SECTOR_IDS = new Set(SECTORS.map((s) => s.id));

function num(value: unknown, min: number, max: number): number | null {
  let n = value;
  if (typeof n === "string") {
    const match = n.match(/-?\d+(?:[.,]\d+)?/);
    if (!match) return null;
    n = Number(match[0].replace(",", "."));
  }
  if (typeof n !== "number" || !Number.isFinite(n)) return null;
  return Math.min(max, Math.max(min, n));
}

function bool(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

function cleanUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const url = value.trim();
  if (!/^https?:\/\//i.test(url)) return null;
  return url.slice(0, 300);
}

function sourcesFrom(value: unknown): WebSource[] {
  if (!Array.isArray(value)) return [];
  const out: WebSource[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const url = cleanUrl(row.url);
    if (!url) continue;
    out.push({
      title: String(row.title ?? "").trim().slice(0, 120) || url,
      url,
      note: String(row.note ?? "").trim().slice(0, 180),
    });
    if (out.length >= 8) break;
  }
  return out;
}

function extractJson(text: string): Record<string, unknown> | null {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced?.[1] ?? text;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const parsed = JSON.parse(raw.slice(start, end + 1)) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function textFrom(body: unknown): string {
  if (!body || typeof body !== "object") return "";
  const o = body as Record<string, unknown>;
  if (typeof o.output_text === "string" && o.output_text.trim()) return o.output_text;
  if (!Array.isArray(o.output)) return "";
  const chunks: string[] = [];
  for (const item of o.output) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    if (typeof row.content === "string") chunks.push(row.content);
    if (!Array.isArray(row.content)) continue;
    for (const part of row.content) {
      if (!part || typeof part !== "object") continue;
      const text = (part as Record<string, unknown>).text;
      if (typeof text === "string") chunks.push(text);
    }
  }
  return chunks.join("\n");
}

function annotationSources(body: unknown): WebSource[] {
  if (!body || typeof body !== "object" || !Array.isArray((body as Record<string, unknown>).output)) return [];
  const out: WebSource[] = [];
  for (const item of (body as { output: unknown[] }).output) {
    if (!item || typeof item !== "object") continue;
    const content = (item as Record<string, unknown>).content;
    if (!Array.isArray(content)) continue;
    for (const part of content) {
      if (!part || typeof part !== "object") continue;
      const annotations = (part as Record<string, unknown>).annotations;
      if (!Array.isArray(annotations)) continue;
      for (const note of annotations) {
        if (!note || typeof note !== "object") continue;
        const row = note as Record<string, unknown>;
        const url = cleanUrl(row.url);
        if (!url) continue;
        out.push({
          title: String(row.title ?? "").trim().slice(0, 120) || url,
          url,
          note: "",
        });
      }
    }
  }
  return out;
}

function mergeSources(primary: WebSource[], extra: WebSource[]): WebSource[] {
  const seen = new Set<string>();
  const out: WebSource[] = [];
  for (const source of [...primary, ...extra]) {
    if (seen.has(source.url)) continue;
    seen.add(source.url);
    out.push(source);
    if (out.length >= 8) break;
  }
  return out;
}

function sectorFrom(value: unknown): SectorId | null {
  if (typeof value !== "string") return null;
  const raw = value.trim().toLowerCase();
  if (SECTOR_IDS.has(raw as SectorId)) return raw as SectorId;
  const s = raw.normalize("NFD").replace(/\p{M}/gu, "");
  if (/restaur|bar\b|taberna|cafeter|asador|meson/.test(s)) return "restaurante";
  if (/peluq|estetic|barber/.test(s)) return "peluqueria";
  if (/clinic|dental|medic|salud|fisio|farmac/.test(s)) return "clinica";
  if (/taller|mecan|neumat/.test(s)) return "taller";
  if (/reform|fontan|electric|alban/.test(s)) return "reformas";
  if (/tiend|comerc|bazar|super/.test(s)) return "comercio";
  return null;
}

function signalsFrom(row: Record<string, unknown> | null): LookupSignals {
  const sector = sectorFrom(row?.sector);
  const website = cleanUrl(row?.website);
  const reviews = num(row?.reviews, 0, 5000);
  const replyRate = num(row?.replyRate, 0, 100);
  const photos = num(row?.photos, 0, 200);
  const daysSincePost = num(row?.daysSincePost, 0, 400);
  const competitorsStrong = num(row?.competitorsStrong, 0, 5);
  return {
    sector,
    rating: num(row?.rating, 1, 5),
    reviews: reviews === null ? null : Math.round(reviews),
    replyRate: replyRate === null ? null : Math.round(replyRate),
    photos: photos === null ? null : Math.round(photos),
    hoursComplete: bool(row?.hoursComplete),
    servicesListed: bool(row?.servicesListed),
    hasWebsite: website ? true : bool(row?.hasWebsite),
    https: website ? website.startsWith("https://") : bool(row?.https),
    hasWhatsapp: bool(row?.hasWhatsapp),
    hasBooking: bool(row?.hasBooking),
    socialActive: bool(row?.socialActive),
    daysSincePost: daysSincePost === null ? null : Math.round(daysSincePost),
    competitorsStrong: competitorsStrong === null ? null : Math.round(competitorsStrong),
  };
}

async function ask(apiKey: string, model: string, name: string, city: string) {
  const prompt = [
    `Busca en internet el negocio local "${name}" en ${city}, España.`,
    "Como mucho dos o tres búsquedas: la ficha de Google o Maps, la web y una red si sale enseguida.",
    "No inventes cifras. Si un dato no se ve, usa null. Responde solo JSON.",
    '{"found":true,"summary":"","sector":null,"rating":null,"reviews":null,"replyRate":null,"photos":null,"hoursComplete":null,"servicesListed":null,"website":null,"https":null,"hasWhatsapp":null,"hasBooking":null,"socialActive":null,"daysSincePost":null,"competitorsStrong":null,"sources":[{"title":"","url":"","note":""}]}',
    "sector: restaurante, peluqueria, clinica, taller, comercio, reformas u otro.",
    "summary: dos frases en español de España. sources: hasta 4 urls https.",
  ].join("\n");

  return fetch("https://api.x.ai/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    signal: AbortSignal.timeout(90_000),
    body: JSON.stringify({
      model,
      max_tool_calls: 3,
      input: [{ role: "user", content: prompt }],
      tools: [
        {
          type: "web_search",
          user_location: {
            type: "approximate",
            country: "ES",
            city: city.slice(0, 60),
            timezone: "Europe/Madrid",
          },
        },
      ],
    }),
  });
}

export const lookupBusiness = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const row = data && typeof data === "object" ? (data as Record<string, unknown>) : {};
    const name = String(row.name ?? "").trim().slice(0, 80);
    const city = String(row.city ?? "").trim().slice(0, 60);
    if (name.length < 2 || city.length < 2) {
      return { ok: false as const, error: "Hace falta el nombre del local y la ciudad." };
    }

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) {
      return {
        ok: false as const,
        error: "La búsqueda en internet no está disponible ahora. Puedes rellenar los datos a mano.",
      };
    }

    let res: Response;
    try {
      res = await ask(apiKey, "grok-4.7", name, city);
      if (res.status === 400 || res.status === 404) res = await ask(apiKey, "grok-4.5", name, city);
    } catch {
      return { ok: false as const, error: "La búsqueda no ha respondido. Puedes seguir y completar los datos a mano." };
    }

    if (!res.ok) {
      return { ok: false as const, error: "No se ha podido buscar ahora. Puedes seguir y completar los datos a mano." };
    }

    const body = (await res.json()) as unknown;
    const text = textFrom(body).trim();
    const parsed = extractJson(text);
    const signals = signalsFrom(parsed);
    const summary = String(parsed?.summary ?? "").trim().slice(0, 700) || text.slice(0, 500);
    const dossier: WebDossier = {
      key: dossierKey(name, city),
      found: parsed?.found === true || signals.rating !== null || signals.reviews !== null,
      summary: summary || "No hemos podido resumir lo encontrado.",
      sources: mergeSources(sourcesFrom(parsed?.sources), annotationSources(body)),
      searchedAt: new Date().toISOString(),
    };
    if (dossier.sources.length > 0) dossier.found = true;

    return { ok: true as const, dossier, signals };
  });
