import { i as __toESM } from "../_runtime.mjs";
import { I as sourceLabel, S as dossierKey, d as SIZES, n as BLANK, p as applySignals, r as EXAMPLE, u as SECTORS } from "./model-0x2P62br.mjs";
import { J as require_jsx_runtime, Y as require_react, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ArrowLeft, g as ArrowRight } from "../_libs/lucide-react.mjs";
import { a as useVis, o as useVisibilityReady, r as Wordmark } from "./store-B8IpEYCh.mjs";
import { i as useCatalog, n as hostsFor, r as lookupBusiness } from "./lookup.functions-BB3LCdvi.mjs";
import { n as Route$1 } from "./router-DR-yNhNv.mjs";
import { t as Presence } from "./presence-BoVyIdGG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/diagnostico-QwLrqftz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STEPS = [
	"Negocio",
	"Ficha",
	"Contacto",
	"Zona"
];
function DiagnosticoPage() {
	const search = Route$1.useSearch();
	const ready = useVisibilityReady();
	const existing = useVis((s) => s.profile);
	const applyProfile = useVis((s) => s.applyProfile);
	const setDossier = useVis((s) => s.setDossier);
	const dossier = useVis((s) => s.dossier);
	const { entries } = useCatalog();
	const navigate = useNavigate();
	const [step, setStep] = (0, import_react.useState)(0);
	const [error, setError] = (0, import_react.useState)("");
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)(search.caso === "getafe" ? EXAMPLE : null);
	(0, import_react.useEffect)(() => {
		if (draft || !ready) return;
		setDraft(existing ?? BLANK);
	}, [
		draft,
		ready,
		existing
	]);
	(0, import_react.useEffect)(() => {
		if (step !== 4 || !draft) return;
		const timer = window.setTimeout(() => {
			applyProfile(draft);
			navigate({ to: "/espacio" });
		}, 1600);
		return () => window.clearTimeout(timer);
	}, [
		step,
		draft,
		applyProfile,
		navigate
	]);
	if (!draft) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-screen bg-paper" });
	const evidence = dossier && dossier.key === dossierKey(draft.name, draft.city) ? dossier.evidence ?? [] : [];
	const cite = (field) => evidence.find((item) => item.field === field);
	function patch(partial) {
		setDraft((prev) => prev ? {
			...prev,
			...partial
		} : prev);
	}
	function next() {
		if (!draft || searching) return;
		if (step === 0) {
			if (draft.name.trim().length < 2 || draft.city.trim().length < 2) {
				setError("Hace falta el nombre del local y la ciudad.");
				return;
			}
			const key = dossierKey(draft.name, draft.city);
			if (dossier?.key === key) {
				setError("");
				setStep(1);
				return;
			}
			runSearch(draft);
			return;
		}
		setError("");
		setStep((s) => Math.min(4, s + 1));
	}
	async function runSearch(current) {
		setSearching(true);
		setError("");
		try {
			const res = await lookupBusiness({ data: {
				name: current.name.trim(),
				city: current.city.trim(),
				sites: hostsFor(entries, current.sector)
			} });
			if (!res.ok) {
				setError(res.error);
				return;
			}
			setDraft(applySignals(current, res.signals));
			setDossier(res.dossier);
			setStep(1);
		} catch {
			setError("La búsqueda no ha respondido. Puedes seguir y completar los datos a mano.");
		} finally {
			setSearching(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-navy",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mx-auto flex max-w-xl items-center justify-between px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "inline-flex min-h-11 items-center gap-2 text-sm text-navy/70",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Inicio"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-xl px-5 pb-28",
				children: [
					step < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-medium tracking-widest text-navy/50 uppercase",
						children: [
							"Paso ",
							step + 1,
							" de 4 · ",
							STEPS[step]
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-4 gap-2",
						children: STEPS.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1 rounded-full ${index <= step ? "bg-forest" : "bg-paper-2"}` }, label))
					})] }) : null,
					step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl",
								children: "¿De qué local hablamos?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-navy/70",
								children: "Con el nombre buscamos en internet lo que haya público: ficha, reseñas, web y redes. Luego lo confirmas."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-8 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: "Nombre"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draft.name,
									onChange: (e) => patch({ name: e.target.value }),
									className: "mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4",
									placeholder: "Peluquería Luna",
									autoComplete: "organization"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-4 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: "Ciudad o barrio"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: draft.city,
									onChange: (e) => patch({ city: e.target.value }),
									className: "mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4",
									placeholder: "Getafe",
									autoComplete: "address-level2"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium",
									children: "Sector"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex flex-wrap gap-2",
									children: SECTORS.map((sector) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": draft.sector === sector.id,
										onClick: () => patch({ sector: sector.id }),
										className: `min-h-11 rounded-full px-4 text-sm ${draft.sector === sector.id ? "bg-forest text-paper" : "bg-paper-2 text-navy"}`,
										children: sector.label
									}, sector.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
									className: "text-sm font-medium",
									children: "Tamaño"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 grid gap-2 sm:grid-cols-3",
									children: SIZES.map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": draft.size === size.id,
										onClick: () => patch({ size: size.id }),
										className: `min-h-16 rounded-2xl px-3 py-2 text-left ${draft.size === size.id ? "bg-forest text-paper" : "bg-paper-2"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-medium",
											children: size.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-sm ${draft.size === size.id ? "text-paper/75" : "text-navy/60"}`,
											children: size.hint
										})]
									}, size.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-6 text-sm text-forest underline decoration-forest/30 underline-offset-4",
								onClick: () => setDraft(EXAMPLE),
								children: "Rellenar con Peluquería Luna, un caso de Getafe"
							}),
							dossier?.key === dossierKey(draft.name, draft.city) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-3 block text-sm text-navy/60 underline decoration-navy/20 underline-offset-4",
								onClick: () => void runSearch(draft),
								children: "Volver a buscar este local"
							}) : null
						]
					}) : null,
					step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl",
								children: "Lo que aparece en internet"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-navy/70",
								children: "Sale de páginas públicas. No entra en ninguna cuenta. Corrige lo que no cuadre antes de seguir."
							})] }),
							dossier && dossier.key === dossierKey(draft.name, draft.city) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-3xl bg-paper-2 p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium tracking-widest text-forest uppercase",
										children: dossier.found ? "Encontrado" : "Poca huella"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm",
										children: dossier.summary
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-navy/60",
										children: "Si un control no sale en este resumen, es un valor provisional. Cámbialo."
									}),
									dossier.sources.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-3 space-y-2",
										children: dossier.sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: source.url,
											target: "_blank",
											rel: "noreferrer",
											className: "break-words text-sm text-forest underline decoration-forest/30 underline-offset-4",
											children: sourceLabel(source)
										}), source.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-navy/60",
											children: source.note
										}) : null] }, source.url))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm text-navy/60",
										children: "No ha quedado ninguna página para citar."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "mt-3 text-sm text-navy/70 underline decoration-navy/20 underline-offset-4",
										onClick: () => void runSearch(draft),
										children: "Volver a buscar"
									})
								]
							}) : null,
							dossier && dossier.key === dossierKey(draft.name, draft.city) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, { dossier }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Valoración",
								display: draft.rating.toFixed(1),
								min: 1,
								max: 5,
								step: .1,
								value: draft.rating,
								source: cite("rating"),
								onChange: (rating) => patch({ rating })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Número de reseñas",
								display: String(Math.round(draft.reviews)),
								min: 0,
								max: 5e3,
								step: 1,
								value: draft.reviews,
								source: cite("reviews"),
								onChange: (reviews) => patch({ reviews })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Reseñas respondidas",
								display: `${Math.round(draft.replyRate)}%`,
								min: 0,
								max: 100,
								step: 5,
								value: draft.replyRate,
								source: cite("replyRate"),
								onChange: (replyRate) => patch({ replyRate }),
								hint: "De cada 100 reseñas, a cuántas habéis contestado."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Fotos en la ficha",
								display: String(Math.round(draft.photos)),
								min: 0,
								max: 30,
								step: 1,
								value: draft.photos,
								source: cite("photos"),
								onChange: (photos) => patch({ photos })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									on: draft.hoursComplete,
									label: "El horario está completo, sábado incluido",
									source: cite("hoursComplete"),
									onClick: () => patch({ hoursComplete: !draft.hoursComplete })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									on: draft.servicesListed,
									label: "Los servicios tienen nombre claro",
									source: cite("servicesListed"),
									onClick: () => patch({ servicesListed: !draft.servicesListed })
								})]
							})
						]
					}) : null,
					step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl",
								children: "Web, WhatsApp y redes"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-navy/70",
								children: "Lo que ve alguien con el móvil en la calle, no lo que hay en un escritorio."
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										on: draft.hasWebsite,
										label: "Hay página web",
										source: cite("website"),
										onClick: () => patch({ hasWebsite: !draft.hasWebsite })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										on: draft.https,
										label: "La web abre con candado (https)",
										source: cite("https"),
										onClick: () => patch({ https: !draft.https })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										on: draft.hasWhatsapp,
										label: "WhatsApp visible sin hacer scroll",
										source: cite("hasWhatsapp"),
										onClick: () => patch({ hasWhatsapp: !draft.hasWhatsapp })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										on: draft.hasBooking,
										label: "Se puede reservar o pedir hora con claridad",
										source: cite("hasBooking"),
										onClick: () => patch({ hasBooking: !draft.hasBooking })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										on: draft.socialActive,
										label: "Hay al menos una red en uso",
										source: cite("socialActive"),
										onClick: () => patch({ socialActive: !draft.socialActive })
									})
								]
							}),
							draft.hasWebsite ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Segundos en cargar en el móvil",
								display: draft.mobileSeconds.toFixed(1),
								min: 1.5,
								max: 9,
								step: .1,
								value: draft.mobileSeconds,
								onChange: (mobileSeconds) => patch({ mobileSeconds }),
								hint: "Si no lo has medido, 4 o 5 segundos es una estimación honesta para muchas webs antiguas."
							}) : null,
							draft.socialActive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Días desde la última publicación",
								display: String(Math.round(draft.daysSincePost)),
								min: 0,
								max: 60,
								step: 1,
								value: draft.daysSincePost,
								source: cite("daysSincePost"),
								onChange: (daysSincePost) => patch({ daysSincePost })
							}) : null
						]
					}) : null,
					step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-8 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-4xl",
								children: "Los de al lado"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-navy/70",
								children: [
									"Piensa en negocios parecidos de ",
									draft.city || "tu zona",
									" con más reseñas, más fotos o mejor respuesta."
								]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
								label: "Competidores que se ven más fuertes",
								display: String(Math.round(draft.competitorsStrong)),
								min: 0,
								max: 5,
								step: 1,
								value: draft.competitorsStrong,
								source: cite("competitorsStrong"),
								onChange: (competitorsStrong) => patch({ competitorsStrong }),
								hint: "Cero si no los has mirado todavía. El plan incluye hacerlo con calma."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-2xl bg-paper-2 p-4 text-sm text-navy/75",
								children: "Al continuar usamos lo que has confirmado, incluida la búsqueda, y dejamos tres acciones, un plan de 90 días y una bandeja para no perder mensajes."
							})
						]
					}) : null,
					step === 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-16",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-widest text-forest uppercase",
								children: "Ordenando"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-3 font-display text-4xl",
								children: "Estamos cruzando lo que has confirmado."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-8 space-y-3 text-navy/80",
								children: [
									"Ficha, fotos y horario",
									"Reseñas y si se responde",
									"Web, WhatsApp y silencio en redes",
									"Tres acciones, no veinte"
								].map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-lime" }), line]
								}, line))
							})
						]
					}) : null,
					searching ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-navy/70",
						children: "Buscando la ficha, las reseñas de Google y las redes. Puede tardar un minuto."
					}) : null,
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-clay",
							children: error
						}), step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-2 text-sm text-forest underline decoration-forest/30 underline-offset-4",
							onClick: () => {
								setError("");
								setStep(1);
							},
							children: "Seguir y rellenar a mano"
						}) : null]
					}) : null
				]
			}),
			step < 4 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "safe-bottom fixed inset-x-0 bottom-0 border-t border-paper-2 bg-paper/95 px-5 py-3 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-12 px-3 text-sm text-navy/70 disabled:opacity-30",
						disabled: step === 0 || searching,
						onClick: () => {
							setError("");
							setStep((s) => Math.max(0, s - 1));
						},
						children: "Atrás"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: next,
						disabled: searching,
						className: "inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-5 font-medium text-navy disabled:opacity-60",
						children: [searching ? "Buscando en internet…" : step === 0 ? dossier?.key === dossierKey(draft.name, draft.city) ? "Seguir" : "Buscar en internet" : step === 3 ? "Ver el informe" : "Seguir", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				})
			}) : null
		]
	});
}
function Slider({ label, display, hint, min, max, step, value, source, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-baseline justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm font-medium",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-display text-3xl tabular-nums",
					children: display
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: "mt-2 w-full",
				type: "range",
				min,
				max,
				step,
				value,
				onChange: (e) => onChange(Number(e.target.value))
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-1 block text-sm text-navy/60",
				children: hint
			}) : null,
			source ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: source.url,
				target: "_blank",
				rel: "noreferrer",
				className: "mt-1 block break-words text-sm text-forest underline decoration-forest/30 underline-offset-4",
				children: ["Fuente: ", source.label]
			}) : null
		]
	});
}
function Toggle({ on, label, source, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-pressed": on,
		onClick,
		className: `flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl px-4 text-left ${on ? "bg-forest text-paper" : "bg-paper-2 text-navy"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm font-medium",
			children: on ? "Sí" : "No"
		})]
	}), source ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: source.url,
		target: "_blank",
		rel: "noreferrer",
		className: "mt-1 block break-words px-1 text-sm text-forest underline decoration-forest/30 underline-offset-4",
		children: ["Fuente: ", source.label]
	}) : null] });
}
//#endregion
export { DiagnosticoPage as component };
