import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Plus, c as Inbox, d as Compass, f as Check, i as Star, l as FileText, m as CalendarDays, n as Trash2, o as Menu, p as ChartColumn, r as Tags, s as ListChecks } from "../_libs/lucide-react.mjs";
import { C as sizeLine, E as zoneBenchmark, S as sectorLabel, T as useVisibilityReady, _ as isStale, a as LEAD_CHANNELS, b as openWhatsApp, c as PLANS, d as ScoreRing, g as hoursSince, h as effectiveProfile, m as diagnose, o as LEAD_STATUS, p as areaById, r as CopyButton, s as NEXT_MODULES, t as AREAS, v as leadStats, w as useVis, x as reviewRequest, y as narrativeKey } from "./store-K1CvXpBd.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as ResponsiveContainer, i as Bar, n as YAxis, o as Tooltip, r as XAxis, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/espacio-C4t_hj2-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var refineReport = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0367d1a581c99f2818cadd01e678e72088d38d406509ef7cf0ff0a7275ac8dfc"));
function useReport() {
	const profile = useVis((s) => s.profile);
	const extraReviews = useVis((s) => s.extraReviews);
	return (0, import_react.useMemo)(() => {
		if (!profile) return null;
		return diagnose(effectiveProfile(profile, extraReviews));
	}, [profile, extraReviews]);
}
function Hoy() {
	const profile = useVis((s) => s.profile);
	const tasks = useVis((s) => s.tasks);
	const leads = useVis((s) => s.leads);
	const checkins = useVis((s) => s.checkins);
	const addCheckin = useVis((s) => s.addCheckin);
	const report = useReport();
	const stats = leadStats(leads);
	const next = tasks.find((task) => !task.done) ?? null;
	const [note, setNote] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
					score: report.total,
					large: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium tracking-widest text-forest uppercase",
							children: report.band.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-2 font-display text-4xl",
							children: [
								profile.name,
								", ",
								profile.city
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-navy/70",
							children: report.band.line
						})
					]
				})]
			}),
			stats.stale > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl bg-clay-soft px-4 py-3 text-sm text-clay",
				children: stats.stale === 1 ? "Hay un contacto nuevo con más de 24 horas sin pasar a atendido." : `Hay ${stats.stale} contactos nuevos con más de 24 horas sin pasar a atendidos.`
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: "Hoy, solo esto"
			}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mt-3 rounded-3xl bg-navy p-5 text-paper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-lime uppercase",
						children: next.weekLabel
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-3xl",
						children: next.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-paper/75",
						children: next.why
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-sm text-paper/80",
						children: ["Primero: ", next.steps[0]]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 rounded-3xl bg-forest px-5 py-4 text-paper",
				children: "El plan de 90 días está cerrado. Toca medirlo, no añadir tareas."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: "Las tres prioridades"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-3 grid gap-3 md:grid-cols-3",
				children: report.priorities.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl text-forest",
							children: index + 1
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-medium",
							children: item.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-navy/70",
							children: item.today
						})
					]
				}, item.area))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Nota de la semana"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-navy/70",
						children: "Una frase basta: cuántas llamadas, si respondisteis, si salió una reseña. El panel deja de ser una foto fija."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: note,
						onChange: (e) => setNote(e.target.value),
						rows: 3,
						className: "mt-4 w-full rounded-2xl bg-paper px-4 py-3",
						placeholder: "Esta semana entraron cuatro WhatsApp y devolvimos la llamada del martes."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-3 min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper",
						onClick: () => {
							addCheckin(note);
							setNote("");
						},
						children: "Guardar nota"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3",
						children: checkins.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-navy/50",
								children: new Date(item.at).toLocaleDateString("es-ES", {
									day: "numeric",
									month: "short"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.note })]
						}, item.id))
					})
				]
			})
		]
	});
}
var LEVELS = [
	{
		id: "tu",
		label: "Hazlo tú"
	},
	{
		id: "ayuda",
		label: "Con ayuda"
	},
	{
		id: "confia",
		label: "Lo hace Confía360"
	}
];
var HORIZON = [
	{
		id: "30",
		label: "30 días"
	},
	{
		id: "60",
		label: "60 días"
	},
	{
		id: "90",
		label: "90 días"
	}
];
function Plan() {
	const profile = useVis((s) => s.profile);
	const tasks = useVis((s) => s.tasks);
	const toggleTask = useVis((s) => s.toggleTask);
	const [horizon, setHorizon] = (0, import_react.useState)("all");
	const [open, setOpen] = (0, import_react.useState)(tasks.find((t) => !t.done)?.id ?? null);
	const [level, setLevel] = (0, import_react.useState)("tu");
	const visible = tasks.filter((task) => horizon === "all" || task.horizon === horizon);
	const done = tasks.filter((task) => task.done).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-4xl",
			children: "Plan de 90 días"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-navy/70",
			children: sizeLine(profile.size)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 text-sm tabular-nums text-navy/60",
			children: [
				done,
				" de ",
				tasks.length,
				" hechas"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
				on: horizon === "all",
				onClick: () => setHorizon("all"),
				label: "Todo"
			}), HORIZON.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
				on: horizon === item.id,
				onClick: () => setHorizon(item.id),
				label: item.label
			}, item.id))]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-5 space-y-3",
			children: visible.map((task) => {
				const expanded = open === task.id;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-3xl shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": task.done,
							onClick: () => toggleTask(task.id),
							className: `mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${task.done ? "bg-forest text-paper" : "bg-paper-2 text-transparent"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: task.done ? "Marcar pendiente" : "Marcar hecha"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "min-h-11 flex-1 text-left",
							onClick: () => setOpen(expanded ? null : task.id),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs tracking-widest text-navy/45 uppercase",
								children: [
									task.weekLabel,
									" · ",
									areaById(task.area).label
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `mt-1 block font-medium ${task.done ? "text-navy/45 line-through" : ""}`,
								children: task.title
							})]
						})]
					}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-paper-2 px-4 py-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-navy/75",
								children: task.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 flex flex-wrap gap-2",
								children: LEVELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
									on: level === item.id,
									onClick: () => setLevel(item.id),
									label: item.label
								}, item.id))
							}),
							level === "tu" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "mt-4 list-decimal space-y-2 pl-5 text-sm",
								children: task.steps.map((step) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: step }, step))
							}) : null,
							level === "ayuda" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm",
								children: task.help
							}) : null,
							level === "confia" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm",
								children: task.service
							}) : null
						]
					}) : null]
				}, task.id);
			})
		})
	] });
}
function Reputacion() {
	const profile = useVis((s) => s.profile);
	const reviews = useVis((s) => s.reviews);
	const reviewLink = useVis((s) => s.reviewLink);
	const setReviewLink = useVis((s) => s.setReviewLink);
	const setReply = useVis((s) => s.setReply);
	const markReplied = useVis((s) => s.markReplied);
	const addReviewLogged = useVis((s) => s.addReviewLogged);
	const extraReviews = useVis((s) => s.extraReviews);
	const report = useReport();
	const message = reviewRequest(profile, reviewLink);
	const pending = reviews.filter((r) => !r.replied);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Circuito de reputación"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "No se compran reseñas ni se regala nada a cambio. Se pide en el momento justo, se responde y se aprende de la que duele."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "grid gap-3 sm:grid-cols-4",
				children: [
					"Detectar el buen momento",
					"Pedir con respeto",
					"Responder en 48 h",
					"Anotar el fallo real"
				].map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl bg-paper-2 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl text-forest",
						children: index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm font-medium",
						children: step
					})]
				}, step))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl shadow-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-navy/60",
							children: "Valoración que has confirmado"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display text-4xl tabular-nums",
							children: [
								profile.rating.toFixed(1),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-lg text-navy/50",
									children: [
										"· ",
										profile.reviews + extraReviews,
										" reseñas"
									]
								})
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-forest",
							children: [
								"Respuesta ",
								profile.replyRate,
								"%"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-navy/70",
						children: report.findings.find((f) => f.area === "reputacion")?.detail
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 min-h-11 rounded-full bg-forest px-4 text-sm font-medium text-paper",
						onClick: addReviewLogged,
						children: "He conseguido una reseña nueva"
					}),
					extraReviews > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-navy/60",
						children: [
							"Has registrado ",
							extraReviews,
							" desde que abriste el panel. La puntuación ya las cuenta."
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-navy p-5 text-paper",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Mensaje para pedirla"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block text-sm text-paper/70",
						children: ["Enlace de tu ficha, si lo tienes", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: reviewLink,
							onChange: (e) => setReviewLink(e.target.value),
							placeholder: "https://",
							className: "mt-2 min-h-12 w-full rounded-2xl bg-navy-soft px-4 text-paper"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 whitespace-pre-wrap text-sm text-paper/85",
						children: message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
							text: message,
							label: "Copiar mensaje"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full bg-lime px-4 text-sm font-medium text-navy",
							onClick: () => openWhatsApp(message),
							children: "Abrir en WhatsApp"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: "Ensayo de respuestas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-navy/60",
					children: ["Estos textos son de práctica, no tus reseñas reales. ", pending.length === 0 ? "No queda ninguna sin responder." : `Quedan ${pending.length} sin marcar.`]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-4",
					children: reviews.map((review) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `rounded-3xl p-5 ${review.stars <= 3 ? "bg-clay-soft" : "shadow-card"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-medium",
									children: [
										review.author,
										" · ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "tabular-nums",
											children: review.stars
										}),
										" estrellas"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-navy/50",
									children: [
										"hace ",
										review.daysAgo,
										" días"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: review.text
							}),
							review.stars <= 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm text-clay",
								children: "Protocolo: lee entero, agradece, no discutas, pasa el detalle a privado y anota si el fallo es real."
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-4 block text-sm",
								children: ["Respuesta, editable antes de publicar", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: review.suggestedReply,
									onChange: (e) => setReply(review.id, e.target.value),
									rows: 4,
									className: "mt-2 w-full rounded-2xl bg-paper px-3 py-2"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { text: review.suggestedReply }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => markReplied(review.id),
									className: `min-h-11 rounded-full px-4 text-sm font-medium ${review.replied ? "bg-forest text-paper" : "bg-paper-2"}`,
									children: review.replied ? "Marcada como respondida" : "Marcar respondida"
								})]
							})
						]
					}, review.id))
				})
			] })
		]
	});
}
function Bandeja() {
	const leads = useVis((s) => s.leads);
	const setLeadStatus = useVis((s) => s.setLeadStatus);
	const addLead = useVis((s) => s.addLead);
	const removeLead = useVis((s) => s.removeLead);
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [channel, setChannel] = (0, import_react.useState)("whatsapp");
	const stats = leadStats(leads);
	const ordered = [...leads].sort((a, b) => Number(isStale(b)) - Number(isStale(a)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Bandeja"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "Los cuatro primeros son de práctica, para ver el circuito. Bórralos y mete los de verdad. Aquí no se conecta Instagram ni el teléfono: tú apuntas lo que entra."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-2 gap-3 md:grid-cols-4",
				children: [
					["Recibidos", stats.received],
					["Atendidos", stats.attended],
					["Con presupuesto o cita", stats.quoted],
					["Sin respuesta +24 h", stats.stale]
				].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl bg-paper-2 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-navy/60",
						children: label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "font-display text-4xl tabular-nums",
						children: value
					})]
				}, String(label)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "grid gap-3 rounded-3xl shadow-card p-4 md:grid-cols-[1fr_1fr_auto]",
				onSubmit: (e) => {
					e.preventDefault();
					addLead({
						name,
						channel,
						note
					});
					setName("");
					setNote("");
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Nombre",
						className: "min-h-12 rounded-2xl bg-paper-2 px-4",
						"aria-label": "Nombre del contacto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: note,
						onChange: (e) => setNote(e.target.value),
						placeholder: "Qué ha pedido",
						className: "min-h-12 rounded-2xl bg-paper-2 px-4",
						"aria-label": "Nota"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2 md:col-span-3",
						children: [LEAD_CHANNELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filter, {
							on: channel === item.id,
							onClick: () => setChannel(item.id),
							label: item.label
						}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-sm font-medium text-paper",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Añadir"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: ordered.map((lead) => {
					const stale = isStale(lead);
					const channel = LEAD_CHANNELS.find((c) => c.id === lead.channel)?.label;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `rounded-3xl p-4 ${stale ? "bg-clay-soft" : "shadow-card"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-medium",
									children: lead.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-navy/60",
									children: [
										channel,
										" · ",
										hoursSince(lead.createdAt) < 1 ? "ahora" : `hace ${Math.round(hoursSince(lead.createdAt))} h`
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Quitar a ${lead.name}`,
									onClick: () => removeLead(lead.id),
									className: "flex h-11 w-11 items-center justify-center rounded-full bg-paper-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm",
								children: lead.note
							}),
							stale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-clay",
								children: "Lleva más de un día como nuevo. Conviene responder antes de pedir más contactos."
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: LEAD_STATUS.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLeadStatus(lead.id, status.id),
									className: `min-h-10 rounded-full px-3 text-sm ${lead.status === status.id ? "bg-forest text-paper" : "bg-paper-2"}`,
									children: status.label
								}, status.id))
							})
						]
					}, lead.id);
				})
			})
		]
	});
}
function Contenido() {
	const profile = useVis((s) => s.profile);
	const posts = useVis((s) => s.posts);
	const togglePost = useVis((s) => s.togglePost);
	const approved = posts.filter((p) => p.approved).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-4xl",
			children: "Contenido del mes"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 max-w-2xl text-navy/70",
			children: [
				"Borradores para ",
				profile.name,
				" en ",
				profile.city,
				", en el tono de un ",
				sectorLabel(profile.sector).toLowerCase(),
				". Nada se publica solo. Llevas ",
				approved,
				" de ",
				posts.length,
				" aprobados."
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-6 space-y-4",
			children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs tracking-widest text-navy/45 uppercase",
						children: [
							post.when,
							" · ",
							post.channel,
							" · ",
							post.format
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 font-display text-2xl",
						children: post.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm",
						children: post.copy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-navy/60",
						children: ["Foto: ", post.photoHint]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
							text: `${post.title}\n\n${post.copy}`,
							label: "Copiar texto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => togglePost(post.id),
							className: `min-h-11 rounded-full px-4 text-sm font-medium ${post.approved ? "bg-forest text-paper" : "bg-paper-2"}`,
							children: post.approved ? "Aprobado para publicar" : "Aprobar"
						})]
					})
				]
			}, post.id))
		})
	] });
}
function Resultados() {
	const profile = useVis((s) => s.profile);
	const extra = useVis((s) => s.extraReviews);
	const tasks = useVis((s) => s.tasks);
	const leads = useVis((s) => s.leads);
	const report = useReport();
	const stats = leadStats(leads);
	const done = tasks.filter((t) => t.done).length;
	const bench = zoneBenchmark(effectiveProfile(profile, extra));
	const max = Math.max(bench.yours, bench.zone, 1);
	const [chartOn, setChartOn] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setChartOn(true), []);
	const data = AREAS.map((area) => ({
		name: area.short,
		puntos: report.scores[area.id]
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "¿Están llegando oportunidades?"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "Lo que ves sale de lo que has confirmado y de lo que apuntas aquí. La zona es una estimación, no un rastreo."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Presencia",
						value: String(report.total),
						hint: report.band.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Reseñas contadas",
						value: String(bench.yours),
						hint: extra ? `${extra} registradas en el panel` : "Aún no has sumado ninguna aquí"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "Contactos atendidos",
						value: `${stats.attended}/${stats.received}`,
						hint: stats.stale === 0 ? "Ninguno supera las 24 h" : stats.stale === 1 ? "1 lleva más de un día" : `${stats.stale} llevan más de un día`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl p-4 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "px-2 font-display text-2xl",
					children: "Las siete áreas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 h-72",
					children: chartOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data,
							layout: "vertical",
							margin: {
								left: 4,
								right: 12,
								top: 8,
								bottom: 8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									type: "number",
									domain: [0, 100],
									hide: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									type: "category",
									dataKey: "name",
									width: 68,
									axisLine: false,
									tickLine: false,
									tick: {
										fill: "var(--color-navy)",
										fontSize: 13
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									cursor: { fill: "var(--color-paper-2)" },
									contentStyle: {
										background: "var(--color-paper)",
										border: "none",
										borderRadius: 12,
										color: "var(--color-navy)"
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "puntos",
									fill: "var(--color-forest)",
									radius: [
										0,
										8,
										8,
										0
									],
									barSize: 14
								})
							]
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full rounded-2xl bg-paper-2" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Reseñas frente a la zona"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
						label: profile.name,
						value: bench.yours,
						max
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Meter, {
						label: "Referencia de la zona",
						value: bench.zone,
						max,
						muted: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-navy/65",
						children: [
							"La referencia suma margen según los ",
							profile.competitorsStrong,
							" competidores que marcaste como más fuertes. Si el número no te representa, vuelve al diagnóstico y cámbialo."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-navy/70",
				children: [
					"Llevas ",
					done,
					" de ",
					tasks.length,
					" tareas del plan. Completarlas no garantiza una cifra de ventas. Sí suele hacer que más gente entienda el negocio antes de escribir."
				]
			})
		]
	});
}
function Informe({ onGo }) {
	const profile = useVis((s) => s.profile);
	const narrative = useVis((s) => s.narrative);
	const setNarrative = useVis((s) => s.setNarrative);
	const report = useReport();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const key = narrativeKey(profile, report.total);
	const cached = narrative?.key === key ? narrative.text : "";
	async function ask() {
		setBusy(true);
		setError("");
		try {
			const res = await refineReport({ data: {
				name: profile.name,
				city: profile.city,
				sector: sectorLabel(profile.sector),
				score: report.total,
				findings: report.findings.map((f) => ({
					area: areaById(f.area).label,
					score: f.score,
					headline: f.headline
				}))
			} });
			if (!res.ok) {
				setError(res.error);
				return;
			}
			setNarrative({
				key,
				text: res.text
			});
		} catch {
			setError("No se ha podido pedir la lectura.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
					score: report.total,
					large: true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-forest uppercase",
						children: report.band.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-4xl",
						children: ["Informe de ", profile.name]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 max-w-xl text-navy/70",
						children: report.band.line
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: report.findings.map((finding) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-3 rounded-3xl p-5 shadow-card sm:grid-cols-[7rem_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-4xl tabular-nums text-forest",
						children: finding.score
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-navy/55",
						children: areaById(finding.area).label
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: finding.headline
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-navy/75",
						children: finding.detail
					})] })]
				}, finding.area))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: "Tres acciones, en este orden"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-3 space-y-3",
					children: report.priorities.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-3xl bg-navy p-5 text-paper",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs tracking-widest text-lime uppercase",
								children: ["Prioridad ", index + 1]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 font-display text-2xl",
								children: item.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-paper/75",
								children: item.why
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm",
								children: ["Hoy: ", item.today]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-paper/70",
								children: ["En 30 días: ", item.expect]
							})
						]
					}, item.area))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 text-sm text-forest underline decoration-forest/30 underline-offset-4",
					onClick: () => onGo("plan"),
					children: "Verlo en el plan de 90 días"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl bg-paper-2 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-2xl",
						children: "Lectura con Grok"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-navy/70",
						children: "Opcional. Redacta los mismos datos en tres párrafos. No inventa métricas y no se pide sola: solo si pulsas."
					}),
					cached ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 whitespace-pre-wrap text-sm",
						children: cached
					}) : null,
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-clay",
						children: error
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: () => void ask(),
						className: "mt-4 min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper disabled:opacity-60",
						children: busy ? "Redactando…" : cached ? "Volver a pedirla" : "Pedir la lectura"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-navy/55",
				children: "Método: no entramos en tu cuenta de Google, ni en la web, ni en las redes. La puntuación sale de lo que confirmas. Si un número está mal, el informe también. Cámbialo y se recalcula."
			})
		]
	});
}
function Precios() {
	const interests = useVis((s) => s.interests);
	const toggleInterest = useVis((s) => s.toggleInterest);
	const profile = useVis((s) => s.profile);
	const pitch = `Hola, soy de ${profile.name} (${profile.city}). He hecho el diagnóstico de Confía360 Visibility y quiero hablar del acompañamiento.`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Cómo seguir"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "El diagnóstico ya es tuyo. Estos precios son una propuesta para cuando quieras herramienta o que alguien lo haga contigo. Aquí no se cobra."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: PLANS.map((plan) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `rounded-3xl p-5 ${plan.featured ? "bg-forest text-paper" : "shadow-card"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs tracking-widest uppercase ${plan.featured ? "text-lime" : "text-navy/45"}`,
							children: plan.featured ? "Por dónde empezar" : plan.who
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-display text-3xl",
							children: plan.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-display text-4xl tabular-nums",
							children: [plan.price, plan.period ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg",
								children: plan.period
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2 text-sm",
							children: plan.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `mt-0.5 h-4 w-4 ${plan.featured ? "text-lime" : "text-forest"}` }), item]
							}, item))
						})
					]
				}, plan.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
					text: pitch,
					label: "Copiar mensaje para MundoConfía"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-full bg-lime px-4 text-sm font-medium text-navy",
					onClick: () => openWhatsApp(pitch),
					children: "Abrir WhatsApp"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl",
					children: "Puerta al resto de Confía360"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-navy/70",
					children: "Visibility detecta la necesidad. Estos módulos vienen después. Anota interés: queda guardado en este dispositivo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 grid gap-3 md:grid-cols-2",
					children: NEXT_MODULES.map((mod) => {
						const on = interests.includes(mod.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-3xl p-5 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: "font-display text-xl",
									children: mod.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-navy/70",
									children: mod.text
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => toggleInterest(mod.id),
									className: `mt-4 min-h-11 rounded-full px-4 text-sm font-medium ${on ? "bg-forest text-paper" : "bg-paper-2"}`,
									children: on ? "Interés anotado" : "Anotar interés"
								})
							]
						}, mod.id);
					})
				})
			] })
		]
	});
}
function ResetBlock() {
	const reset = useVis((s) => s.reset);
	const navigate = useNavigate();
	const [armed, setArmed] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-10 border-t border-paper-2 pt-6",
		children: armed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 rounded-full bg-clay px-4 text-sm font-medium text-paper",
				onClick: () => {
					reset();
					navigate({ to: "/" });
				},
				children: "Sí, borrar este diagnóstico"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "min-h-11 px-3 text-sm",
				onClick: () => setArmed(false),
				children: "Cancelar"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-sm text-navy/50 underline decoration-navy/20 underline-offset-4",
			onClick: () => setArmed(true),
			children: "Empezar de cero con otro negocio"
		})
	});
}
function Filter({ on, onClick, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": on,
		onClick,
		className: `min-h-11 rounded-full px-4 text-sm ${on ? "bg-navy text-paper" : "bg-paper-2 text-navy"}`,
		children: label
	});
}
function Stat({ label, value, hint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl bg-navy p-5 text-paper",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-paper/60",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-4xl tabular-nums",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-paper/70",
				children: hint
			})
		]
	});
}
function Meter({ label, value, max, muted = false }) {
	const width = Math.max(6, Math.round(value / max * 100));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular-nums",
				children: value
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 h-2 rounded-full bg-paper",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `h-2 rounded-full ${muted ? "bg-navy/35" : "bg-forest"}`,
				style: { width: `${width}%` }
			})
		})]
	});
}
var PRIMARY = [
	{
		id: "hoy",
		label: "Hoy",
		icon: Compass
	},
	{
		id: "plan",
		label: "Plan",
		icon: ListChecks
	},
	{
		id: "reputacion",
		label: "Reseñas",
		icon: Star
	},
	{
		id: "bandeja",
		label: "Bandeja",
		icon: Inbox
	}
];
var MORE = [
	{
		id: "contenido",
		label: "Contenido",
		icon: CalendarDays
	},
	{
		id: "resultados",
		label: "Resultados",
		icon: ChartColumn
	},
	{
		id: "informe",
		label: "Informe",
		icon: FileText
	},
	{
		id: "precios",
		label: "Seguir",
		icon: Tags
	}
];
function Shell() {
	const [section, setSection] = (0, import_react.useState)("hoy");
	const [more, setMore] = (0, import_react.useState)(false);
	const profile = useVis((s) => s.profile);
	const extra = useVis((s) => s.extraReviews);
	const navigate = useNavigate();
	const score = diagnose(effectiveProfile(profile, extra)).total;
	function go(id) {
		setSection(id);
		setMore(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-navy md:grid md:grid-cols-[15rem_1fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "hidden border-r border-paper-2 md:flex md:flex-col md:px-4 md:py-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "px-2 font-display text-2xl",
						children: "Confía360"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 text-xs tracking-widest text-navy/45 uppercase",
						children: "Visibility"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "mt-8 flex flex-col gap-1",
						children: [...PRIMARY, ...MORE].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => go(item.id),
							className: `flex min-h-11 items-center gap-2 rounded-2xl px-3 text-left text-sm ${section === item.id ? "bg-navy text-paper" : "text-navy/80"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), item.label]
						}, item.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-paper-2 bg-paper/95 px-4 py-3 backdrop-blur md:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-display text-xl",
							children: profile.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate text-sm text-navy/55",
							children: [
								profile.city,
								" · ",
								score,
								"/100"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "hidden min-h-11 rounded-full bg-paper-2 px-4 text-sm sm:inline",
							onClick: () => void navigate({
								to: "/diagnostico",
								search: {}
							}),
							children: "Ajustar datos"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScoreRing, {
							score,
							dense: true
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "px-4 py-6 pb-28 md:px-8 md:pb-16",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto max-w-3xl",
						children: [
							section === "hoy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hoy, {}) : null,
							section === "plan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plan, {}) : null,
							section === "reputacion" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reputacion, {}) : null,
							section === "bandeja" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bandeja, {}) : null,
							section === "contenido" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contenido, {}) : null,
							section === "resultados" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Resultados, {}) : null,
							section === "informe" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Informe, { onGo: go }) : null,
							section === "precios" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Precios, {}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6 sm:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-sm text-forest underline decoration-forest/30 underline-offset-4",
									onClick: () => void navigate({
										to: "/diagnostico",
										search: {}
									}),
									children: "Ajustar los datos del diagnóstico"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResetBlock, {})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-paper-2 bg-paper md:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "grid grid-cols-5",
					children: [PRIMARY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(item.id),
						className: `flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs ${section === item.id ? "text-forest" : "text-navy/55"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-5 w-5" }), item.label]
					}) }, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setMore((v) => !v),
						className: `flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs ${MORE.some((m) => m.id === section) ? "text-forest" : "text-navy/55"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" }), "Más"]
					}) })]
				})
			}),
			more ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 md:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Cerrar",
					className: "absolute inset-0 bg-navy/40",
					onClick: () => setMore(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "safe-bottom absolute inset-x-0 bottom-0 rounded-t-3xl bg-paper p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "px-2 font-display text-2xl",
						children: "Más"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3",
						children: MORE.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => go(item.id),
							className: "flex min-h-12 w-full items-center gap-3 rounded-2xl px-2 text-left",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), item.label]
						}) }, item.id))
					})]
				})]
			}) : null
		]
	});
}
function EspacioPage() {
	const ready = useVisibilityReady();
	const profile = useVis((s) => s.profile);
	const navigate = useNavigate();
	(0, import_react.useEffect)(() => {
		if (ready && !profile) navigate({ to: "/" });
	}, [
		ready,
		profile,
		navigate
	]);
	if (!ready || !profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-screen bg-paper" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {});
}
//#endregion
export { EspacioPage as component };
