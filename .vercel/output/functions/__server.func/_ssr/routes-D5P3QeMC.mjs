import { N as sectorLabel, l as PLANS, r as EXAMPLE, t as AREAS, x as diagnose } from "./model-0x2P62br.mjs";
import { J as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as ArrowRight, p as Check } from "../_libs/lucide-react.mjs";
import { a as useVis, n as ScoreRing, o as useVisibilityReady, r as Wordmark } from "./store-B8IpEYCh.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-D5P3QeMC.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const ready = useVisibilityReady();
	const profile = useVis((s) => s.profile);
	const applyProfile = useVis((s) => s.applyProfile);
	const navigate = useNavigate();
	const sample = diagnose(EXAMPLE);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-navy",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "bg-navy text-paper",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, { light: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						className: "min-h-11 text-sm text-paper/80",
						children: "Admin"
					}), ready && profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/espacio",
						className: "min-h-11 rounded-full bg-lime px-4 py-2 text-sm font-medium text-navy",
						children: "Tu panel"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/diagnostico",
						search: {},
						className: "min-h-11 text-sm text-paper/80",
						children: "Diagnóstico"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-5xl items-end gap-10 px-5 pb-14 pt-6 md:grid-cols-[1.15fr_0.85fr] md:pb-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-lime uppercase",
						children: "Presencia local"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 max-w-xl font-display text-5xl leading-none text-paper md:text-6xl",
						children: "Tu negocio funciona. Ahora haz que te encuentren."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-lg text-lg text-paper/75",
						children: "Confía360 Visibility busca el local por su nombre, reúne lo que haya en internet y lo deja en tres acciones. Tú confirmas. Nada se publica solo."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/diagnostico",
							search: {},
							className: "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-5 font-medium text-navy",
							children: ["Empezar con mi negocio", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex min-h-12 items-center justify-center rounded-full px-5 text-paper ring-1 ring-paper/25",
							onClick: () => {
								applyProfile(EXAMPLE);
								navigate({ to: "/espacio" });
							},
							children: "Abrir el caso de Getafe"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-paper/55",
						children: "El caso es Peluquería Luna, un ejemplo. No entra en ninguna cuenta de Google."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
					className: "rounded-3xl bg-paper p-3 text-navy shadow-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-paper-2 p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium tracking-widest text-navy/50 uppercase",
								children: "Informe de ejemplo"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, { score: sample.total }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-2xl",
										children: EXAMPLE.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-navy/60",
										children: [
											EXAMPLE.city,
											" · ",
											sectorLabel(EXAMPLE.sector)
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm font-medium text-forest",
										children: sample.band.label
									})
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-5 space-y-3",
								children: sample.priorities.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-lg text-forest",
										children: index + 1
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.title })]
								}, item.area))
							})
						]
					})
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-5xl px-5 py-14",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-4xl",
						children: "Qué busca, y qué no inventa"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-navy/70",
						children: "A partir del nombre del local recorre lo público: ficha, reseñas, web, redes y los directorios del admin. Si un dato no aparece, no lo rellena. Cada fuente lleva su enlace. Tú confirmas antes de que cuente."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 divide-y divide-paper-2 border-y border-paper-2",
						children: AREAS.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:items-baseline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: area.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-navy/70",
								children: area.question
							})]
						}, area.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-navy text-paper",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-3",
					children: [
						["Hazlo tú", "Guía corta, en el orden correcto, con el texto listo para copiar."],
						["Con ayuda", "Una sesión breve. Compartes pantalla y sales con la tarea hecha."],
						["Lo hace Confía360", "El equipo lo ejecuta. Tú apruebas antes de que nada se publique."]
					].map(([title, text]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-paper/70",
						children: text
					})] }, title))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-5xl px-5 py-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-end justify-between gap-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl md:text-4xl",
						children: "Precios que no dejan fuera al autónomo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-navy/70",
						children: "Propuesta. Aquí no se cobra nada: sirve para ver el camino, del diagnóstico gratis al acompañamiento."
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-4 md:grid-cols-4",
					children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `flex flex-col rounded-3xl p-5 ${plan.featured ? "bg-forest text-paper" : "bg-paper shadow-card"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-xs tracking-widest uppercase ${plan.featured ? "text-lime" : "text-navy/50"}`,
								children: plan.featured ? "Por dónde empezar" : plan.who
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-3 font-display text-2xl",
								children: plan.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 font-display text-4xl tabular-nums",
								children: [plan.price, plan.period ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-lg",
									children: plan.period
								}) : null]
							}),
							!plan.featured ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-navy/60",
								children: plan.who
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-paper/70",
								children: plan.who
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 space-y-2 text-sm",
								children: plan.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-lime" : "text-forest"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
								}, item))
							})
						]
					}, plan.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mx-auto max-w-5xl px-5 pb-20",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-paper-2 px-6 py-10 md:px-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-2xl font-display text-3xl leading-tight md:text-4xl",
						children: "No te vendemos tecnología. Te ayudamos a que te vean, te escriban y no se pierda el mensaje."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/diagnostico",
						search: {},
						className: "mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-5 font-medium text-paper",
						children: ["Hacer el diagnóstico", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
					})]
				})
			})
		] })]
	});
}
//#endregion
export { Home as component };
