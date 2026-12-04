import { J as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/presence-BoVyIdGG.js
var import_jsx_runtime = require_jsx_runtime();
var AI_LABEL = {
	visto: "Aparece en una página pública",
	"no-consta": "No aparece en lo público",
	"no-probado": "No se puede entrar en el producto"
};
function Presence({ dossier }) {
	const reviews = dossier.googleReviews ?? [];
	const socials = dossier.socials ?? [];
	const ai = dossier.ai ?? [];
	const reviewsUrl = dossier.reviewsUrl || reviews[0]?.url || "";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Reseñas de Google"
					}),
					reviewsUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: reviewsUrl,
						target: "_blank",
						rel: "noreferrer",
						className: "mt-2 inline-block text-sm text-forest underline decoration-forest/30 underline-offset-4",
						children: "Ver las reseñas en Google"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-navy/60",
						children: "No ha quedado el enlace de la ficha."
					}),
					reviews.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3",
						children: reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-paper p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium",
									children: [review.author, review.stars ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-navy/50",
										children: [
											" · ",
											review.stars,
											" de 5"
										]
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-navy/80",
									children: review.text
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: review.url,
									target: "_blank",
									rel: "noreferrer",
									className: "mt-2 inline-block break-words text-sm text-forest underline decoration-forest/30 underline-offset-4",
									children: "Ver esta reseña"
								})
							]
						}, `${review.author}-${review.text.slice(0, 24)}`))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-navy/60",
						children: "No hemos podido copiar el texto de las reseñas. El enlace de arriba abre la ficha."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Redes"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-navy/60",
						children: "Instagram, Facebook, TikTok, LinkedIn y YouTube. Solo si hay un perfil con enlace."
					}),
					socials.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-2",
						children: socials.map((social) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: social.url,
							target: "_blank",
							rel: "noreferrer",
							className: "break-words text-sm text-forest underline decoration-forest/30 underline-offset-4",
							children: social.network
						}), social.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-navy/60",
							children: social.note
						}) : null] }, social.url))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-navy/60",
						children: "No ha aparecido ningún perfil público."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Otras IAs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-navy/60",
						children: "No entramos en ChatGPT, Perplexity ni Gemini. Si una página pública los cita, el enlace va debajo."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 space-y-3",
						children: ai.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-medium",
								children: [
									item.name,
									" · ",
									AI_LABEL[item.status] ?? item.status
								]
							}),
							item.detail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-navy/70",
								children: item.detail
							}) : null,
							item.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.url,
								target: "_blank",
								rel: "noreferrer",
								className: "break-words text-sm text-forest underline decoration-forest/30 underline-offset-4",
								children: "Ver la fuente"
							}) : null
						] }, item.name))
					})
				]
			})
		]
	});
}
//#endregion
export { Presence as t };
