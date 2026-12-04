import { createServerFn } from "@tanstack/react-start";

type FindingIn = { area: string; score: number; headline: string };

function parseInput(input: unknown): {
  name: string;
  city: string;
  sector: string;
  score: number;
  findings: FindingIn[];
} | null {
  if (!input || typeof input !== "object") return null;
  const o = input as Record<string, unknown>;
  const name = String(o.name ?? "").trim().slice(0, 80);
  const city = String(o.city ?? "").trim().slice(0, 60);
  const sector = String(o.sector ?? "").trim().slice(0, 60);
  const score = Number(o.score);
  if (!name || !city || !Number.isFinite(score)) return null;
  const findings = Array.isArray(o.findings)
    ? o.findings.slice(0, 7).flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const row = item as Record<string, unknown>;
        const headline = String(row.headline ?? "").trim().slice(0, 220);
        if (!headline) return [];
        return [
          {
            area: String(row.area ?? "").slice(0, 40),
            score: Number.isFinite(Number(row.score)) ? Math.round(Number(row.score)) : 0,
            headline,
          },
        ];
      })
    : [];
  return { name, city, sector, score: Math.round(score), findings };
}

export const refineReport = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }) => {
    const parsed = parseInput(data);
    if (!parsed) return { ok: false as const, error: "Faltan datos del negocio." };

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "La lectura con Grok no está disponible ahora. El informe sigue siendo válido." };

    const lines = parsed.findings.map((f) => `- ${f.area} (${f.score}/100): ${f.headline}`).join("\n");
    const prompt = [
      "Eres el redactor de Confía360 Visibility. Español de España, cercano y serio.",
      "Sin tecnicismos, sin exclamaciones, sin promesas de facturación, sin asteriscos ni títulos.",
      `Negocio: ${parsed.name} en ${parsed.city}. Sector: ${parsed.sector}. Puntuación: ${parsed.score}/100.`,
      "Hallazgos:",
      lines || "- Sin hallazgos adicionales.",
      "Escribe exactamente 3 párrafos cortos, separados por una línea en blanco:",
      "1. Qué está razonablemente bien.",
      "2. La acción más importante de esta semana, concreta.",
      "3. Qué resultado es razonable esperar en 30 días, sin inventar cifras.",
      "No inventes datos que no estén arriba.",
    ].join("\n");

    try {
      const res = await fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        signal: AbortSignal.timeout(25_000),
        body: JSON.stringify({
          model: "grok-4.5",
          max_tokens: 420,
          temperature: 0.4,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      if (!res.ok) return { ok: false as const, error: "Grok no ha podido redactar ahora. Prueba de nuevo en un momento." };
      const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const text = body.choices?.[0]?.message?.content?.trim() ?? "";
      if (!text) return { ok: false as const, error: "La respuesta ha llegado vacía." };
      return { ok: true as const, text: text.slice(0, 1800) };
    } catch {
      return { ok: false as const, error: "No ha habido respuesta. El informe no se ha perdido." };
    }
  });
