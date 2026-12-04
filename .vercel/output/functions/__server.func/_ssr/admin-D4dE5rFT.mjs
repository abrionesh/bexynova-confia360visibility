import { i as __toESM } from "../_runtime.mjs";
import { P as sectorLabel, u as SECTORS } from "./model-Dxa10mEX.mjs";
import { J as require_jsx_runtime, Y as require_react, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as ArrowLeft } from "../_libs/lucide-react.mjs";
import { a as useVis, o as useVisibilityReady, r as Wordmark } from "./store-D6rkNrvd.mjs";
import { i as useCatalog } from "./lookup.functions-BqPIjBW_.mjs";
import { t as ResearchButton } from "./research-NhM2t9vY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-D4dE5rFT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var HASH = "4c92f7da67b9209077b9e24699368d8e39fc75b95c26a7a7d3162503e2a469d6";
var SESSION = "confia360-admin-session";
function hex(buffer) {
	return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function same(a, b) {
	if (a.length !== b.length) return false;
	let diff = 0;
	for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
	return diff === 0;
}
async function passwordMatches(input) {
	const normalized = input.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
	if (!normalized || typeof crypto === "undefined" || !crypto.subtle) return false;
	return same(hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(normalized))), HASH);
}
function adminOpen() {
	return typeof sessionStorage !== "undefined" && sessionStorage.getItem(SESSION) === "1";
}
function openAdmin() {
	sessionStorage.setItem(SESSION, "1");
}
function closeAdmin() {
	sessionStorage.removeItem(SESSION);
}
function AdminPage() {
	const [phase, setPhase] = (0, import_react.useState)("wait");
	(0, import_react.useEffect)(() => {
		setPhase(adminOpen() ? "open" : "locked");
	}, []);
	if (phase === "wait") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { className: "min-h-screen bg-paper" });
	if (phase === "locked") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { onOpen: () => setPhase("open") });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-navy",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex max-w-3xl items-center justify-between px-5 py-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex min-h-11 items-center gap-2 text-sm text-navy/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Inicio"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-3xl space-y-10 px-5 pb-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-widest text-navy/50 uppercase",
						children: "Admin"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 font-display text-4xl",
						children: "Diagnósticos y búsquedas"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 text-sm text-navy/60",
						onClick: () => {
							closeAdmin();
							setPhase("locked");
						},
						children: "Cerrar"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SavedDiagnostics, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Directories, {})
			]
		})]
	});
}
function Lock({ onOpen }) {
	const [value, setValue] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		const ok = await passwordMatches(value);
		setBusy(false);
		if (!ok) {
			setError("No es la contraseña.");
			return;
		}
		openAdmin();
		setValue("");
		onOpen();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-paper text-navy",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mx-auto flex max-w-md items-center justify-between px-5 py-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex min-h-11 items-center gap-2 text-sm text-navy/70",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), "Inicio"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wordmark, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-md px-5 pt-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest text-navy/50 uppercase",
					children: "Admin"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-4xl",
					children: "Entra para ver los diagnósticos"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-navy/70",
					children: "La lista de locales y los directorios de búsqueda están detrás de esta puerta."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-8",
					onSubmit: (event) => void submit(event),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: "Contraseña"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "password",
								value,
								onChange: (e) => setValue(e.target.value),
								autoComplete: "current-password",
								className: "mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4"
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-clay",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy || value.trim().length === 0,
							className: "mt-4 min-h-12 rounded-full bg-navy px-5 text-sm font-medium text-paper disabled:opacity-50",
							children: busy ? "Comprobando…" : "Entrar"
						})
					]
				})
			]
		})]
	});
}
function SavedDiagnostics() {
	const ready = useVisibilityReady();
	const records = useVis((s) => s.records);
	const applyProfile = useVis((s) => s.applyProfile);
	const setDossier = useVis((s) => s.setDossier);
	const removeRecord = useVis((s) => s.removeRecord);
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-3xl",
			children: "Diagnósticos guardados"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-navy/70",
			children: "Solo se ven aquí. Se guardan al terminar un diagnóstico."
		}),
		!ready || records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-sm text-navy/60",
			children: "Todavía no hay ninguno."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-4 grid gap-3",
			children: records.map((record) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "rounded-3xl bg-paper-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: record.profile.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-navy/60",
						children: [
							record.profile.city,
							" · ",
							sectorLabel(record.profile.sector),
							" · ",
							record.score,
							"/100 ·",
							" ",
							new Date(record.savedAt).toLocaleDateString("es-ES", {
								day: "numeric",
								month: "short",
								year: "numeric"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper",
								onClick: () => {
									setDossier(record.dossier);
									applyProfile(record.profile);
									navigate({ to: "/espacio" });
								},
								children: "Abrir"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchButton, {
								profile: record.profile,
								onDone: () => void navigate({ to: "/espacio" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "min-h-11 px-2 text-sm text-navy/50",
								onClick: () => removeRecord(record.id),
								children: "Quitar"
							})
						]
					})
				]
			}, record.id))
		})
	] });
}
function Directories() {
	const { entries, add, remove, restore } = useCatalog();
	const general = entries.filter((entry) => entry.sector === null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl",
				children: "Dónde se busca"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-xl text-navy/70",
				children: "La lista general se mira en todos los locales. La sectorial solo cuando el negocio es de ese sector."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectoryGroup, {
				title: "General",
				hint: "Google, Business, prensa y webs de la zona. Valen para cualquier local.",
				entries: general,
				sector: null,
				onAdd: add,
				onRemove: remove
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "Sectorial"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-navy/70",
					children: "Un directorio de clínicas no se usa para un bar, y al revés."
				})] }), SECTORS.map((sector) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DirectoryGroup, {
					title: sector.label,
					entries: entries.filter((entry) => entry.sector === sector.id),
					sector: sector.id,
					onAdd: add,
					onRemove: remove
				}, sector.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-sm text-navy/50 underline decoration-navy/20 underline-offset-4",
				onClick: restore,
				children: "Volver a la lista inicial"
			})
		]
	});
}
function DirectoryGroup({ title, hint, entries, sector, onAdd, onRemove }) {
	const [name, setName] = (0, import_react.useState)("");
	const [host, setHost] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl bg-paper-2 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: title
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-navy/60",
				children: hint
			}) : null,
			sector ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs tracking-widest text-navy/40 uppercase",
				children: sectorLabel(sector)
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-3 divide-y divide-paper",
				children: [entries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "py-3 text-sm text-navy/50",
					children: "Todavía no hay directorios en este sector."
				}) : null, entries.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: entry.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `https://${entry.host}`,
							target: "_blank",
							rel: "noreferrer",
							className: "block truncate text-sm text-forest underline decoration-forest/30 underline-offset-4",
							children: entry.host
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 shrink-0 px-2 text-sm text-clay",
						onClick: () => onRemove(entry.id),
						children: "Quitar"
					})]
				}, entry.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]",
				onSubmit: (event) => {
					event.preventDefault();
					const message = onAdd({
						name,
						host,
						sector
					});
					setError(message);
					if (!message) {
						setName("");
						setHost("");
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Nombre",
						className: "min-h-12 rounded-2xl bg-paper px-3",
						"aria-label": `Nombre del directorio, ${title}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: host,
						onChange: (e) => setHost(e.target.value),
						placeholder: "dominio.es",
						className: "min-h-12 rounded-2xl bg-paper px-3",
						"aria-label": `Dominio, ${title}`,
						inputMode: "url"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-12 rounded-full bg-navy px-4 text-sm font-medium text-paper",
						children: "Añadir"
					})
				]
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-clay",
				children: error
			}) : null
		]
	});
}
//#endregion
export { AdminPage as component };
