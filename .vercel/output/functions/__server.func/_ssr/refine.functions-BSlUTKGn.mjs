import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/refine.functions-BSlUTKGn.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function parseInput(input) {
	if (!input || typeof input !== "object") return null;
	const o = input;
	const name = String(o.name ?? "").trim().slice(0, 80);
	const city = String(o.city ?? "").trim().slice(0, 60);
	const sector = String(o.sector ?? "").trim().slice(0, 60);
	const score = Number(o.score);
	if (!name || !city || !Number.isFinite(score)) return null;
	const findings = Array.isArray(o.findings) ? o.findings.slice(0, 7).flatMap((item) => {
		if (!item || typeof item !== "object") return [];
		const row = item;
		const headline = String(row.headline ?? "").trim().slice(0, 220);
		if (!headline) return [];
		return [{
			area: String(row.area ?? "").slice(0, 40),
			score: Number.isFinite(Number(row.score)) ? Math.round(Number(row.score)) : 0,
			headline
		}];
	}) : [];
	return {
		name,
		city,
		sector,
		score: Math.round(score),
		findings
	};
}
var refineReport_createServerFn_handler = createServerRpc({
	id: "0367d1a581c99f2818cadd01e678e72088d38d406509ef7cf0ff0a7275ac8dfc",
	name: "refineReport",
	filename: "src/lib/visibility/refine.functions.ts"
}, (opts) => refineReport.__executeServer(opts));
var refineReport = createServerFn({ method: "POST" }).validator((input) => input).handler(refineReport_createServerFn_handler, async ({ data }) => {
	const parsed = parseInput(data);
	if (!parsed) return {
		ok: false,
		error: "Faltan datos del negocio."
	};
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "La lectura con Grok no está disponible ahora. El informe sigue siendo válido."
	};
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
		"No inventes datos que no estén arriba."
	].join("\n");
	try {
		const res = await fetch("https://api.x.ai/v1/chat/completions", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`
			},
			signal: AbortSignal.timeout(25e3),
			body: JSON.stringify({
				model: "grok-4.5",
				max_tokens: 420,
				temperature: .4,
				messages: [{
					role: "user",
					content: prompt
				}]
			})
		});
		if (!res.ok) return {
			ok: false,
			error: "Grok no ha podido redactar ahora. Prueba de nuevo en un momento."
		};
		const text = (await res.json()).choices?.[0]?.message?.content?.trim() ?? "";
		if (!text) return {
			ok: false,
			error: "La respuesta ha llegado vacía."
		};
		return {
			ok: true,
			text: text.slice(0, 1800)
		};
	} catch {
		return {
			ok: false,
			error: "No ha habido respuesta. El informe no se ha perdido."
		};
	}
});
//#endregion
export { refineReport_createServerFn_handler };
