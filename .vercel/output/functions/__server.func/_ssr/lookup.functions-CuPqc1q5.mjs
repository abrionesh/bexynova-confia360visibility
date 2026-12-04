import { S as dossierKey, u as SECTORS } from "./model-0x2P62br.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createServerRpc } from "./createServerRpc-A6pJPYTF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/lookup.functions-CuPqc1q5.js
var SECTOR_IDS = new Set(SECTORS.map((s) => s.id));
var EVIDENCE_FIELDS = /* @__PURE__ */ new Set([
	"rating",
	"reviews",
	"replyRate",
	"photos",
	"hoursComplete",
	"servicesListed",
	"website",
	"https",
	"hasWhatsapp",
	"hasBooking",
	"socialActive",
	"daysSincePost",
	"competitorsStrong"
]);
function num(value, min, max) {
	let n = value;
	if (typeof n === "string") {
		const match = n.match(/-?\d+(?:[.,]\d+)?/);
		if (!match) return null;
		n = Number(match[0].replace(",", "."));
	}
	if (typeof n !== "number" || !Number.isFinite(n)) return null;
	return Math.min(max, Math.max(min, n));
}
function bool(value) {
	return typeof value === "boolean" ? value : null;
}
function cleanUrl(value) {
	if (typeof value !== "string") return null;
	const url = value.trim();
	if (!/^https?:\/\//i.test(url)) return null;
	return url.slice(0, 300);
}
function cleanHost(value) {
	if (typeof value !== "string") return null;
	const host = value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "").replace(/^www\./, "");
	if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) || host.length > 80) return null;
	return host;
}
function sourcesFrom(value) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const url = cleanUrl(row.url);
		if (!url) continue;
		out.push({
			title: String(row.title ?? "").trim().slice(0, 120) || url,
			url,
			note: String(row.note ?? "").trim().slice(0, 180)
		});
		if (out.length >= 8) break;
	}
	return out;
}
function evidenceFrom(value) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const url = cleanUrl(row.url);
		const field = String(row.field ?? "").trim();
		if (!url || !EVIDENCE_FIELDS.has(field)) continue;
		out.push({
			field,
			label: String(row.label ?? "").trim().slice(0, 80) || field,
			url
		});
		if (out.length >= 14) break;
	}
	return out;
}
function extractJson(text) {
	const raw = text.match(/```(?:json)?\s*([\s\S]*?)```/)?.[1] ?? text;
	const start = raw.indexOf("{");
	const end = raw.lastIndexOf("}");
	if (start < 0 || end <= start) return null;
	try {
		const parsed = JSON.parse(raw.slice(start, end + 1));
		return parsed && typeof parsed === "object" ? parsed : null;
	} catch {
		return null;
	}
}
function textFrom(body) {
	if (!body || typeof body !== "object") return "";
	const o = body;
	if (typeof o.output_text === "string" && o.output_text.trim()) return o.output_text;
	if (!Array.isArray(o.output)) return "";
	const chunks = [];
	for (const item of o.output) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		if (typeof row.content === "string") chunks.push(row.content);
		if (!Array.isArray(row.content)) continue;
		for (const part of row.content) {
			if (!part || typeof part !== "object") continue;
			const text = part.text;
			if (typeof text === "string") chunks.push(text);
		}
	}
	return chunks.join("\n");
}
function annotationSources(body) {
	if (!body || typeof body !== "object" || !Array.isArray(body.output)) return [];
	const out = [];
	for (const item of body.output) {
		if (!item || typeof item !== "object") continue;
		const content = item.content;
		if (!Array.isArray(content)) continue;
		for (const part of content) {
			if (!part || typeof part !== "object") continue;
			const annotations = part.annotations;
			if (!Array.isArray(annotations)) continue;
			for (const note of annotations) {
				if (!note || typeof note !== "object") continue;
				const row = note;
				const url = cleanUrl(row.url);
				if (!url) continue;
				out.push({
					title: String(row.title ?? "").trim().slice(0, 120) || url,
					url,
					note: ""
				});
			}
		}
	}
	return out;
}
function mergeSources(primary, extra) {
	const seen = /* @__PURE__ */ new Set();
	const out = [];
	for (const source of [...primary, ...extra]) {
		if (seen.has(source.url)) continue;
		seen.add(source.url);
		out.push(source);
		if (out.length >= 12) break;
	}
	return out;
}
function sectorFrom(value) {
	if (typeof value !== "string") return null;
	const raw = value.trim().toLowerCase();
	if (SECTOR_IDS.has(raw)) return raw;
	const s = raw.normalize("NFD").replace(/\p{M}/gu, "");
	if (/restaur|bar\b|taberna|cafeter|asador|meson/.test(s)) return "restaurante";
	if (/peluq|estetic|barber/.test(s)) return "peluqueria";
	if (/clinic|dental|medic|salud|fisio|farmac/.test(s)) return "clinica";
	if (/taller|mecan|neumat/.test(s)) return "taller";
	if (/reform|fontan|electric|alban/.test(s)) return "reformas";
	if (/tiend|comerc|bazar|super/.test(s)) return "comercio";
	return null;
}
function signalsFrom(row) {
	const sector = sectorFrom(row?.sector);
	const website = cleanUrl(row?.website);
	const reviews = num(row?.reviews, 0, 5e3);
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
		competitorsStrong: competitorsStrong === null ? null : Math.round(competitorsStrong)
	};
}
function sitesFrom(value) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) {
		const host = cleanHost(item);
		if (!host || out.includes(host)) continue;
		out.push(host);
		if (out.length >= 18) break;
	}
	return out;
}
var AI_NAMES = [
	"ChatGPT",
	"Perplexity",
	"Gemini"
];
function reviewsFrom(value, fallbackUrl) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const text = String(row.text ?? "").trim().slice(0, 280);
		const url = cleanUrl(row.url) ?? fallbackUrl;
		if (!text || !url) continue;
		const stars = num(row.stars, 1, 5);
		out.push({
			author: String(row.author ?? "").trim().slice(0, 60) || "Cliente",
			stars: stars === null ? null : Math.round(stars),
			text,
			url
		});
		if (out.length >= 4) break;
	}
	return out;
}
function socialsFrom(value) {
	if (!Array.isArray(value)) return [];
	const out = [];
	for (const item of value) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const url = cleanUrl(row.url);
		const network = String(row.network ?? "").trim().slice(0, 40);
		if (!url || !network) continue;
		out.push({
			network,
			url,
			note: String(row.note ?? "").trim().slice(0, 140)
		});
		if (out.length >= 6) break;
	}
	return out;
}
function aiFrom(value) {
	const parsed = [];
	if (Array.isArray(value)) for (const item of value) {
		if (!item || typeof item !== "object") continue;
		const row = item;
		const name = String(row.name ?? "").trim().slice(0, 40);
		if (!name) continue;
		const status = row.status === "visto" || row.status === "no-consta" || row.status === "no-probado" ? row.status : "no-probado";
		parsed.push({
			name,
			status,
			detail: String(row.detail ?? "").trim().slice(0, 180),
			url: cleanUrl(row.url)
		});
	}
	return AI_NAMES.map((name) => {
		return parsed.find((item) => item.name.toLowerCase() === name.toLowerCase()) ?? {
			name,
			status: "no-probado",
			detail: "No entramos en el producto. Solo contaría una página pública que cite al local.",
			url: null
		};
	});
}
async function complete(apiKey, model, prompt, city) {
	return fetch("https://api.x.ai/v1/responses", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		signal: AbortSignal.timeout(45e3),
		body: JSON.stringify({
			model,
			max_tool_calls: 3,
			input: [{
				role: "user",
				content: prompt
			}],
			tools: [{
				type: "web_search",
				user_location: {
					type: "approximate",
					country: "ES",
					city: city.slice(0, 60),
					timezone: "Europe/Madrid"
				}
			}]
		})
	});
}
function corePrompt(name, city) {
	return [
		`Abre la ficha de Google Maps de "${name}" en ${city}, España. No inventes. Solo JSON.`,
		"reviewsUrl: enlace para ver las reseñas. googleReviews: hasta 4 reseñas públicas con author, stars, text y esa url.",
		"Rellena rating, reviews, photos, hoursComplete, servicesListed, website, https, hasBooking, sector y summary en dos frases.",
		"evidence: un enlace https por dato. field: rating, reviews, photos, hoursComplete, servicesListed, website, https o hasBooking.",
		"{\"found\":true,\"summary\":\"\",\"sector\":null,\"rating\":null,\"reviews\":null,\"photos\":null,\"hoursComplete\":null,\"servicesListed\":null,\"website\":null,\"https\":null,\"hasBooking\":null,\"reviewsUrl\":null,\"googleReviews\":[{\"author\":\"\",\"stars\":5,\"text\":\"\",\"url\":\"https://...\"}],\"evidence\":[{\"field\":\"rating\",\"label\":\"Google Maps\",\"url\":\"https://...\"}],\"sources\":[{\"title\":\"\",\"url\":\"\",\"note\":\"\"}]}",
		"sector: restaurante, peluqueria, clinica, taller, comercio, reformas u otro."
	].join("\n");
}
function sidePrompt(name, city, sites) {
	const dirs = sites.slice(0, 8).join(", ");
	return [
		`Busca presencia pública de "${name}" en ${city}, España. No inventes. Solo JSON.`,
		"socials: perfiles reales de Instagram, Facebook, TikTok, LinkedIn o YouTube, cada uno con url https.",
		dirs ? `Mira también: ${dirs}.` : "",
		"ai: ChatGPT, Perplexity y Gemini. status visto solo con una página pública y su url. Si no sale, no-consta. Si no puedes entrar, no-probado.",
		"hasWhatsapp, socialActive, daysSincePost y competitorsStrong solo si se ven.",
		"{\"hasWhatsapp\":null,\"socialActive\":null,\"daysSincePost\":null,\"competitorsStrong\":null,\"socials\":[{\"network\":\"Instagram\",\"url\":\"https://...\",\"note\":\"\"}],\"ai\":[{\"name\":\"ChatGPT\",\"status\":\"no-probado\",\"detail\":\"\",\"url\":null}],\"sources\":[{\"title\":\"\",\"url\":\"\",\"note\":\"\"}]}"
	].join("\n");
}
var lookupBusiness_createServerFn_handler = createServerRpc({
	id: "e6cc7efb9ea97744b409698bf6de50e86a40375b97a65d85d20ac309a05a1ac3",
	name: "lookupBusiness",
	filename: "src/lib/visibility/lookup.functions.ts"
}, (opts) => lookupBusiness.__executeServer(opts));
var lookupBusiness = createServerFn({ method: "POST" }).validator((input) => input).handler(lookupBusiness_createServerFn_handler, async ({ data }) => {
	const row = data && typeof data === "object" ? data : {};
	const name = String(row.name ?? "").trim().slice(0, 80);
	const city = String(row.city ?? "").trim().slice(0, 60);
	const sites = sitesFrom(row.sites);
	if (name.length < 2 || city.length < 2) return {
		ok: false,
		error: "Hace falta el nombre del local y la ciudad."
	};
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "La búsqueda en internet no está disponible ahora. Puedes rellenar los datos a mano."
	};
	let model = "grok-4-1-fast-reasoning";
	let core;
	try {
		core = await complete(apiKey, model, corePrompt(name, city), city);
		if (core.status === 400 || core.status === 404) {
			model = "grok-4.7";
			core = await complete(apiKey, model, corePrompt(name, city), city);
		}
	} catch {
		return {
			ok: false,
			error: "La búsqueda no ha respondido. Puedes seguir y completar los datos a mano."
		};
	}
	if (!core.ok) return {
		ok: false,
		error: "No se ha podido buscar ahora. Puedes seguir y completar los datos a mano."
	};
	let side = null;
	try {
		side = await complete(apiKey, model, sidePrompt(name, city, sites), city);
		if (!side.ok) side = null;
	} catch {
		side = null;
	}
	const body = await core.json();
	const sideBody = side ? await side.json() : null;
	const text = textFrom(body).trim();
	const sideText = sideBody ? textFrom(sideBody).trim() : "";
	const parsed = extractJson(text);
	const extra = extractJson(sideText);
	const signals = signalsFrom({
		...parsed ?? {},
		...extra ?? {}
	});
	const evidence = evidenceFrom([...Array.isArray(parsed?.evidence) ? parsed.evidence : [], ...Array.isArray(extra?.evidence) ? extra.evidence : []]);
	const reviewsUrl = cleanUrl(parsed?.reviewsUrl);
	const googleReviews = reviewsFrom(parsed?.googleReviews, reviewsUrl);
	const socials = socialsFrom(extra?.socials);
	if (socials.length > 0 && signals.socialActive === null) signals.socialActive = true;
	const summary = String(parsed?.summary ?? "").trim().slice(0, 700) || text.slice(0, 500);
	const fromEvidence = evidence.map((item) => ({
		title: item.label,
		url: item.url,
		note: ""
	}));
	const fromReviews = googleReviews.map((item) => ({
		title: `Reseña de ${item.author}`,
		url: item.url,
		note: item.text
	}));
	const fromSocials = socials.map((item) => ({
		title: item.network,
		url: item.url,
		note: item.note
	}));
	const dossier = {
		key: dossierKey(name, city),
		found: parsed?.found === true || signals.rating !== null || signals.reviews !== null || googleReviews.length > 0,
		summary: summary || "No hemos podido resumir lo encontrado.",
		sources: mergeSources(mergeSources(mergeSources(sourcesFrom(parsed?.sources), sourcesFrom(extra?.sources)), fromEvidence), mergeSources(fromReviews, mergeSources(fromSocials, annotationSources(body)))),
		evidence,
		reviewsUrl: reviewsUrl ?? googleReviews[0]?.url ?? null,
		googleReviews,
		socials,
		ai: aiFrom(extra?.ai),
		searchedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (dossier.sources.length > 0) dossier.found = true;
	return {
		ok: true,
		dossier,
		signals
	};
});
//#endregion
export { lookupBusiness_createServerFn_handler };
