import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/media.functions-DOfyN2A0.js
var IMAGE_MODEL = "grok-imagine-image-2.0";
var VIDEO_MODEL = "grok-imagine-video-1.5";
function cleanPrompt(value) {
	return String(value ?? "").trim().slice(0, 600);
}
function cleanImage(value) {
	const image = String(value ?? "");
	if (!image.startsWith("data:image/")) return "";
	if (image.length > 18e5) return "";
	return image;
}
async function fileFrom(url, fallback) {
	const res = await fetch(url, { signal: AbortSignal.timeout(4e4) });
	if (!res.ok) return { error: "El archivo generado no se ha podido descargar." };
	const mime = res.headers.get("content-type")?.split(";")[0] || fallback;
	const buf = Buffer.from(await res.arrayBuffer());
	if (buf.length > 12e6) return { error: "El archivo pesa demasiado para guardarlo aquí." };
	return {
		mime,
		base64: buf.toString("base64")
	};
}
function imageUrl(body) {
	if (!body || typeof body !== "object") return "";
	const row = body;
	const direct = typeof row.url === "string" ? row.url : "";
	const nested = typeof row.data?.[0]?.url === "string" ? row.data[0].url : "";
	return direct || nested;
}
async function pullVideo(apiKey, requestId) {
	for (let attempt = 0; attempt < 10; attempt += 1) {
		await new Promise((resolve) => setTimeout(resolve, 4e3));
		const res = await fetch(`https://api.x.ai/v1/videos/${requestId}`, {
			headers: { Authorization: `Bearer ${apiKey}` },
			signal: AbortSignal.timeout(2e4)
		});
		if (!res.ok) continue;
		const body = await res.json();
		if (body.status === "failed" || body.status === "expired") return {
			ok: false,
			error: "No se ha podido generar el vídeo."
		};
		if (body.status === "done" && body.video?.url) {
			const file = await fileFrom(body.video.url, "video/mp4");
			if ("error" in file) return {
				ok: false,
				error: file.error
			};
			return {
				ok: true,
				mime: file.mime,
				base64: file.base64
			};
		}
	}
	return {
		ok: true,
		pending: requestId
	};
}
var makeMedia_createServerFn_handler = createServerRpc({
	id: "f331c8508913e2cf42d3d446c7d6462a4640932d94c81db615a4e001907ade83",
	name: "makeMedia",
	filename: "src/lib/visibility/media.functions.ts"
}, (opts) => makeMedia.__executeServer(opts));
var makeMedia = createServerFn({ method: "POST" }).validator((input) => input).handler(makeMedia_createServerFn_handler, async ({ data }) => {
	const row = data && typeof data === "object" ? data : {};
	const prompt = cleanPrompt(row.prompt);
	const image = cleanImage(row.image);
	const kind = row.kind === "video" ? "video" : "image";
	const requestId = String(row.requestId ?? "").trim();
	if (!prompt && !requestId) return {
		ok: false,
		error: "Escribe qué quieres generar."
	};
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "Ahora no se puede generar. Puedes subir un archivo."
	};
	try {
		if (requestId) return await pullVideo(apiKey, requestId);
		if (kind === "image") {
			const res = await fetch(image ? "https://api.x.ai/v1/images/edits" : "https://api.x.ai/v1/images/generations", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${apiKey}`
				},
				signal: AbortSignal.timeout(5e4),
				body: JSON.stringify(image ? {
					model: IMAGE_MODEL,
					prompt,
					image: {
						url: image,
						type: "image_url"
					}
				} : {
					model: IMAGE_MODEL,
					prompt,
					n: 1
				})
			});
			if (!res.ok) return {
				ok: false,
				error: "No se ha podido generar la imagen."
			};
			const url = imageUrl(await res.json());
			if (!url) return {
				ok: false,
				error: "La imagen no ha llegado."
			};
			const file = await fileFrom(url, "image/jpeg");
			if ("error" in file) return {
				ok: false,
				error: file.error
			};
			return {
				ok: true,
				mime: file.mime,
				base64: file.base64
			};
		}
		const res = await fetch("https://api.x.ai/v1/videos/generations", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			signal: AbortSignal.timeout(3e4),
			body: JSON.stringify({
				model: VIDEO_MODEL,
				prompt,
				duration: 6,
				...image ? { image: { url: image } } : {}
			})
		});
		if (!res.ok) return {
			ok: false,
			error: "No se ha podido empezar el vídeo."
		};
		const started = await res.json();
		if (!started.request_id) return {
			ok: false,
			error: "No se ha podido empezar el vídeo."
		};
		return await pullVideo(apiKey, started.request_id);
	} catch {
		return {
			ok: false,
			error: "La generación no ha respondido. Puedes intentarlo otra vez o subir un archivo."
		};
	}
});
//#endregion
export { makeMedia_createServerFn_handler };
