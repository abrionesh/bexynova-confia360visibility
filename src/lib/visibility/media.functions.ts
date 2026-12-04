import { createServerFn } from "@tanstack/react-start";

const IMAGE_MODEL = "grok-imagine-image-2.0";
const VIDEO_MODEL = "grok-imagine-video-1.5";

type Made = { ok: true; mime: string; base64: string } | { ok: false; error: string } | { ok: true; pending: string };

function cleanPrompt(value: unknown) {
  return String(value ?? "").trim().slice(0, 600);
}

function cleanImage(value: unknown) {
  const image = String(value ?? "");
  if (!image.startsWith("data:image/")) return "";
  if (image.length > 1_800_000) return "";
  return image;
}

async function fileFrom(url: string, fallback: string): Promise<{ mime: string; base64: string } | { error: string }> {
  const res = await fetch(url, { signal: AbortSignal.timeout(40_000) });
  if (!res.ok) return { error: "El archivo generado no se ha podido descargar." };
  const mime = res.headers.get("content-type")?.split(";")[0] || fallback;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > 12_000_000) return { error: "El archivo pesa demasiado para guardarlo aquí." };
  return { mime, base64: buf.toString("base64") };
}

function imageUrl(body: unknown) {
  if (!body || typeof body !== "object") return "";
  const row = body as { url?: unknown; data?: { url?: unknown }[] };
  const direct = typeof row.url === "string" ? row.url : "";
  const nested = typeof row.data?.[0]?.url === "string" ? row.data[0].url : "";
  return direct || nested;
}

async function pullVideo(apiKey: string, requestId: string): Promise<Made> {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 4000));
    const res = await fetch(`https://api.x.ai/v1/videos/${requestId}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) continue;
    const body = (await res.json()) as { status?: string; video?: { url?: string } };
    if (body.status === "failed" || body.status === "expired") {
      return { ok: false, error: "No se ha podido generar el vídeo." };
    }
    if (body.status === "done" && body.video?.url) {
      const file = await fileFrom(body.video.url, "video/mp4");
      if ("error" in file) return { ok: false, error: file.error };
      return { ok: true, mime: file.mime, base64: file.base64 };
    }
  }
  return { ok: true, pending: requestId };
}

export const makeMedia = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<Made> => {
    const row = data && typeof data === "object" ? (data as Record<string, unknown>) : {};
    const prompt = cleanPrompt(row.prompt);
    const image = cleanImage(row.image);
    const kind = row.kind === "video" ? "video" : "image";
    const requestId = String(row.requestId ?? "").trim();
    if (!prompt && !requestId) return { ok: false, error: "Escribe qué quieres generar." };

    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false, error: "Ahora no se puede generar. Puedes subir un archivo." };

    try {
      if (requestId) return await pullVideo(apiKey, requestId);

      if (kind === "image") {
        const res = await fetch(image ? "https://api.x.ai/v1/images/edits" : "https://api.x.ai/v1/images/generations", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(50_000),
          body: JSON.stringify(
            image
              ? { model: IMAGE_MODEL, prompt, image: { url: image, type: "image_url" } }
              : { model: IMAGE_MODEL, prompt, n: 1 },
          ),
        });
        if (!res.ok) return { ok: false, error: "No se ha podido generar la imagen." };
        const url = imageUrl(await res.json());
        if (!url) return { ok: false, error: "La imagen no ha llegado." };
        const file = await fileFrom(url, "image/jpeg");
        if ("error" in file) return { ok: false, error: file.error };
        return { ok: true, mime: file.mime, base64: file.base64 };
      }

      const res = await fetch("https://api.x.ai/v1/videos/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
          model: VIDEO_MODEL,
          prompt,
          duration: 6,
          ...(image ? { image: { url: image } } : {}),
        }),
      });
      if (!res.ok) return { ok: false, error: "No se ha podido empezar el vídeo." };
      const started = (await res.json()) as { request_id?: string };
      if (!started.request_id) return { ok: false, error: "No se ha podido empezar el vídeo." };
      return await pullVideo(apiKey, started.request_id);
    } catch {
      return { ok: false, error: "La generación no ha respondido. Puedes intentarlo otra vez o subir un archivo." };
    }
  });
