import { i as __toESM } from "../_runtime.mjs";
import { A as publishHref, C as effectiveProfile, D as leadStats, E as leadReply, I as sizeLine, L as sourceLabel, M as reviewRequest, O as narrativeKey, P as sectorLabel, R as zoneBenchmark, S as dossierKey, T as isStale, a as LEAD_STATUS, b as channelTarget, c as NEXT_MODULES, i as LEAD_CHANNELS, j as replyDraft, k as networkId, l as PLANS, m as areaById, o as NETWORKS, s as NETWORK_COLOR, t as AREAS, w as hoursSince, x as diagnose } from "./model-Dxa10mEX.mjs";
import { J as require_jsx_runtime, Y as require_react, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Menu, c as FileText, d as ChevronRight, f as ChevronLeft, h as CalendarDays, i as Plus, m as ChartColumn, n as Trash2, o as ListChecks, p as Check, r as Tags, s as Inbox, u as Compass } from "../_libs/lucide-react.mjs";
import { a as useVis, i as openWhatsApp, n as ScoreRing, o as useVisibilityReady, t as CopyButton } from "./store-D6rkNrvd.mjs";
import { t as createServerFn } from "./ssr.mjs";
import { t as createSsrRpc } from "./lookup.functions-BqPIjBW_.mjs";
import { t as ResearchButton } from "./research-NhM2t9vY.mjs";
import { t as Presence } from "./presence-BoVyIdGG.mjs";
import { a as ResponsiveContainer, i as Bar, n as YAxis, o as Tooltip, r as XAxis, t as BarChart } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/espacio-CiWizbC9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DB = "confia360-visibility-media";
var STORE = "files";
function openDb() {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DB, 1);
		request.onupgradeneeded = () => {
			request.result.createObjectStore(STORE);
		};
		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}
async function saveBlob(id, blob) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).put(blob, id);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
}
async function loadBlob(id) {
	const db = await openDb();
	const blob = await new Promise((resolve, reject) => {
		const request = db.transaction(STORE, "readonly").objectStore(STORE).get(id);
		request.onsuccess = () => resolve(request.result ?? null);
		request.onerror = () => reject(request.error);
	});
	db.close();
	return blob;
}
async function dropBlob(id) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE, "readwrite");
		tx.objectStore(STORE).delete(id);
		tx.oncomplete = () => resolve();
		tx.onerror = () => reject(tx.error);
	});
	db.close();
}
var makeMedia = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("f331c8508913e2cf42d3d446c7d6462a4640932d94c81db615a4e001907ade83"));
function useBlobUrl$1(id) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let alive = true;
		let current = null;
		loadBlob(id).then((blob) => {
			if (!alive || !blob) return;
			current = URL.createObjectURL(blob);
			setUrl(current);
		});
		return () => {
			alive = false;
			if (current) URL.revokeObjectURL(current);
		};
	}, [id]);
	return url;
}
async function imageData(blob) {
	const bitmap = await createImageBitmap(blob);
	const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
	const canvas = document.createElement("canvas");
	canvas.width = Math.max(8, Math.round(bitmap.width * scale));
	canvas.height = Math.max(8, Math.round(bitmap.height * scale));
	const ctx = canvas.getContext("2d");
	if (!ctx) return "";
	ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
	bitmap.close();
	return canvas.toDataURL("image/jpeg", .82);
}
function Frame({ item, onRemove }) {
	const url = useBlobUrl$1(item.id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "overflow-hidden rounded-2xl bg-paper-2",
		children: [
			url && item.kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: url,
				alt: "",
				className: "aspect-square w-full object-cover"
			}) : null,
			url && item.kind === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: url,
				controls: true,
				className: "aspect-square w-full bg-navy object-cover"
			}) : null,
			!url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "aspect-square w-full bg-paper-2" }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "flex items-center justify-between gap-2 px-3 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-xs text-navy/60",
					children: item.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 text-sm text-navy/60",
					onClick: onRemove,
					children: "Quitar"
				})]
			})
		]
	});
}
function PostCard({ post }) {
	const togglePost = useVis((s) => s.togglePost);
	const addPostMedia = useVis((s) => s.addPostMedia);
	const removePostMedia = useVis((s) => s.removePostMedia);
	const media = post.media ?? [];
	const [prompt, setPrompt] = (0, import_react.useState)(`${post.title}. ${post.copy}`);
	const [busy, setBusy] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [source, setSource] = (0, import_react.useState)("");
	async function keep(mime, base64, kind, name) {
		const blob = await fetch(`data:${mime};base64,${base64}`).then((res) => res.blob());
		const id = `media-${Date.now()}`;
		await saveBlob(id, blob);
		addPostMedia(post.id, {
			id,
			kind,
			name
		});
	}
	async function generate(kind, fromImage) {
		setError("");
		setBusy(kind === "video" ? "El vídeo puede tardar un minuto." : "Generando la imagen.");
		try {
			let image = "";
			if (fromImage) {
				if (!source) {
					setError("Elige antes una imagen del borrador.");
					return;
				}
				const blob = await loadBlob(source);
				if (!blob) {
					setError("No se ha encontrado esa imagen.");
					return;
				}
				image = await imageData(blob);
			}
			let pending = "";
			for (let attempt = 0; attempt < 3; attempt += 1) {
				const result = await makeMedia({ data: {
					kind,
					prompt,
					image,
					requestId: pending
				} });
				if (!result.ok) {
					setError(result.error);
					return;
				}
				if ("pending" in result) {
					pending = result.pending;
					setBusy("El vídeo sigue generándose.");
					continue;
				}
				await keep(result.mime, result.base64, kind, kind === "video" ? "Vídeo generado" : "Imagen generada");
				return;
			}
			setError("El vídeo sigue en marcha. Vuelve a pedirlo en un momento.");
		} catch {
			setError("No se ha podido generar. Puedes subir un archivo.");
		} finally {
			setBusy("");
		}
	}
	async function upload(files) {
		setError("");
		if (!files) return;
		for (const file of [...files].slice(0, 4)) {
			const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : null;
			if (!kind) continue;
			if (file.size > (kind === "video" ? 18e6 : 6e6)) {
				setError("Ese archivo pesa demasiado. Prueba con uno más corto o más pequeño.");
				continue;
			}
			const id = `media-${Date.now()}-${file.name.slice(0, 12)}`;
			await saveBlob(id, file);
			addPostMedia(post.id, {
				id,
				kind,
				name: file.name
			});
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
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
			media.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: media.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Frame, {
					item,
					onRemove: () => {
						dropBlob(item.id);
						removePostMedia(post.id, item.id);
						if (source === item.id) setSource("");
					}
				}), item.kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: `mt-1 min-h-11 text-sm ${source === item.id ? "text-forest" : "text-navy/60"}`,
					onClick: () => setSource(item.id),
					children: source === item.id ? "Imagen elegida para generar" : "Usar para generar"
				}) : null] }, item.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: ["Texto para generar la imagen o el vídeo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					value: prompt,
					onChange: (e) => setPrompt(e.target.value),
					rows: 3,
					className: "mt-2 w-full rounded-2xl bg-paper-2 px-3 py-2"
				})]
			}),
			busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-navy/60",
				children: busy
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-clay",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
						text: `${post.title}\n\n${post.copy}`,
						label: "Copiar texto"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex min-h-11 cursor-pointer items-center rounded-full bg-paper-2 px-4 text-sm font-medium",
						children: ["Subir imagen o vídeo", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "image/*,video/*",
							multiple: true,
							className: "sr-only",
							onChange: (e) => {
								upload(e.target.files);
								e.target.value = "";
							}
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !!busy,
						className: "min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper disabled:opacity-50",
						onClick: () => void generate("image", false),
						children: "Generar imagen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !!busy,
						className: "min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50",
						onClick: () => void generate("video", false),
						children: "Generar vídeo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !!busy || !source,
						className: "min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50",
						onClick: () => void generate("image", true),
						children: "Variante desde la imagen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !!busy || !source,
						className: "min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50",
						onClick: () => void generate("video", true),
						children: "Vídeo desde la imagen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => togglePost(post.id),
						className: `min-h-11 rounded-full px-4 text-sm font-medium ${post.approved ? "bg-forest text-paper" : "bg-paper-2"}`,
						children: post.approved ? "Aprobado para publicar" : "Aprobar"
					})
				]
			})
		]
	});
}
function useBlobUrl(id) {
	const [url, setUrl] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!id) return;
		let alive = true;
		let current = null;
		loadBlob(id).then((blob) => {
			if (!alive || !blob) return;
			current = URL.createObjectURL(blob);
			setUrl(current);
		});
		return () => {
			alive = false;
			if (current) URL.revokeObjectURL(current);
		};
	}, [id]);
	return url;
}
function Visual({ post, tall, dark }) {
	const image = (post.media ?? []).find((item) => item.kind === "image");
	const video = (post.media ?? []).find((item) => item.kind === "video");
	const url = useBlobUrl(image?.id ?? video?.id ?? null);
	const box = tall ? "aspect-[9/16] max-h-80" : "aspect-square";
	if (url && video && !image) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		src: url,
		controls: true,
		className: `${box} w-full object-cover ${dark ? "bg-navy" : ""}`
	});
	if (url) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: url,
		alt: "",
		className: `${box} w-full object-cover`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `${box} flex items-end p-3 ${dark ? "bg-navy text-paper/70" : "bg-paper-2 text-navy/50"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm",
			children: post.photoHint
		})
	});
}
function PostPreview({ post, name, city }) {
	const network = networkId(post.channel) ?? "Google";
	const color = NETWORK_COLOR[network];
	const caption = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "whitespace-pre-wrap text-sm leading-relaxed",
		children: post.copy
	});
	if (network === "TikTok") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "relative mx-auto max-w-xs overflow-hidden rounded-3xl bg-navy text-paper",
		style: { boxShadow: `inset 0 0 0 3px ${color}` },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visual, {
			post,
			tall: true,
			dark: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/80 to-transparent p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-medium",
				children: name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-paper/85",
				children: post.title
			})]
		})]
	});
	if (network === "WhatsApp") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-3xl bg-[#ECE5DD] p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs font-medium",
			style: { color },
			children: ["WhatsApp · ", name]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 max-w-sm rounded-2xl rounded-tl-sm bg-paper px-3 py-2 shadow-card",
			children: [caption, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-right text-xs text-navy/40",
				children: city
			})]
		})]
	});
	if (network === "Google") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "overflow-hidden rounded-3xl bg-paper shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-1.5",
			style: { background: color }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium tracking-widest uppercase",
					style: { color },
					children: "Novedad · Google"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "mt-2 font-display text-2xl",
					children: post.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3",
					children: caption
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-navy/55",
					children: [
						name,
						" · ",
						city
					]
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "overflow-hidden rounded-3xl bg-paper shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-1.5",
				style: { background: color }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-3 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "h-9 w-9 rounded-full",
					style: { background: color }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-medium",
					children: name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-navy/50",
					children: [
						network,
						" · ",
						city
					]
				})] })]
			}),
			network === "Facebook" || network === "LinkedIn" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 pb-3",
				children: caption
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visual, { post }),
			network === "Instagram" || network === "YouTube" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-4 py-3",
				children: caption
			}) : null
		]
	});
}
var MONTHS = [
	"enero",
	"febrero",
	"marzo",
	"abril",
	"mayo",
	"junio",
	"julio",
	"agosto",
	"septiembre",
	"octubre",
	"noviembre",
	"diciembre"
];
function iso(year, month, day) {
	return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function cells(year, month) {
	const pad = (new Date(year, month, 1).getDay() + 6) % 7;
	const count = new Date(year, month + 1, 0).getDate();
	const days = [...Array(pad).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
	while (days.length % 7) days.push(null);
	return days;
}
function Sheet({ post, onOpen }) {
	const profile = useVis((s) => s.profile);
	const comments = useVis((s) => s.comments) ?? [];
	const events = useVis((s) => s.events) ?? [];
	const posts = useVis((s) => s.posts);
	const addVariant = useVis((s) => s.addVariant);
	const setCommentReply = useVis((s) => s.setCommentReply);
	const markComment = useVis((s) => s.markComment);
	const network = networkId(post.channel);
	const date = events.find((event) => event.postId === post.id)?.date ?? "";
	const mine = comments.filter((comment) => comment.postId === post.id);
	const others = NETWORKS.filter((item) => item !== network);
	const text = `${post.title}\n\n${post.copy}`;
	async function openNetwork(target, body) {
		try {
			await navigator.clipboard.writeText(body);
		} catch {}
		window.open(publishHref(target, body).href, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "ficha-publicacion",
		className: "space-y-4 rounded-3xl border border-paper-2 p-3 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium tracking-widest text-navy/45 uppercase",
				children: "Ficha completa"
			}),
			network ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostPreview, {
				post,
				name: profile.name,
				city: profile.city
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post }),
			network ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void openNetwork(network, text),
				className: "min-h-11 rounded-full px-4 text-sm font-medium text-paper",
				style: { background: NETWORK_COLOR[network] },
				children: publishHref(network, text).label
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-navy/55",
				children: "El texto se copia. Hay que pegarlo en la red: desde aquí no se publica solo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-navy/70",
					children: "Preparar la misma pieza en otra red"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: others.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (!date) return;
							const id = addVariant(post.id, item, date);
							if (id) onOpen(id);
						},
						className: "min-h-11 rounded-full bg-paper px-3 text-sm font-medium",
						style: { boxShadow: `inset 0 0 0 2px ${NETWORK_COLOR[item]}` },
						children: item
					}, item))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-wrap gap-2",
					children: posts.filter((item) => item.id !== post.id && item.title === post.title).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpen(item.id),
						className: "min-h-11 rounded-full bg-paper-2 px-3 text-sm",
						children: ["Ver la de ", item.channel]
					}) }, item.id))
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: "Comentarios y reseñas de esta pieza"
			}), mine.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-navy/60",
				children: "Esta publicación no tiene comentarios ni reseñas apuntadas."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-3 space-y-3",
				children: mine.map((comment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl bg-paper-2 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs tracking-widest text-navy/45 uppercase",
							children: [
								comment.kind === "resena" ? "Reseña" : "Comentario",
								" · ",
								comment.author
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm",
							children: comment.text
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "mt-3 block text-sm",
							children: ["Respuesta sugerida", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: comment.reply,
								onChange: (e) => setCommentReply(comment.id, e.target.value),
								rows: 3,
								className: "mt-2 w-full rounded-2xl bg-paper px-3 py-2"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [network ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void openNetwork(network, comment.reply),
								className: "min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper",
								children: ["Responder en ", network]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => markComment(comment.id),
								className: `min-h-11 rounded-full px-4 text-sm font-medium ${comment.replied ? "bg-forest text-paper" : "bg-paper"}`,
								children: comment.replied ? "Marcada como respondida" : "Marcar respondida"
							})]
						})
					]
				}, comment.id))
			})] })
		]
	});
}
function Publicaciones() {
	useVis((s) => s.profile);
	const posts = useVis((s) => s.posts);
	const events = useVis((s) => s.events) ?? [];
	const today = /* @__PURE__ */ new Date();
	const [view, setView] = (0, import_react.useState)("calendario");
	const [cursor, setCursor] = (0, import_react.useState)({
		year: today.getFullYear(),
		month: today.getMonth()
	});
	const [day, setDay] = (0, import_react.useState)(iso(today.getFullYear(), today.getMonth(), today.getDate()));
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const sheetRef = (0, import_react.useRef)(null);
	const todayIso = iso(today.getFullYear(), today.getMonth(), today.getDate());
	const dated = (0, import_react.useMemo)(() => posts.map((post) => ({
		post,
		date: events.find((event) => event.postId === post.id)?.date ?? "",
		network: networkId(post.channel)
	})), [posts, events]);
	const open = dated.find((item) => item.post.id === openId) ?? null;
	const onDay = dated.filter((item) => item.date === day);
	function chooseDay(date) {
		setDay(date);
		const found = dated.filter((item) => item.date === date);
		setOpenId(found[0]?.post.id ?? null);
	}
	(0, import_react.useEffect)(() => {
		if (!openId) return;
		sheetRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	}, [openId]);
	const grid = cells(cursor.year, cursor.month);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Contenido"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "Calendario o lista. Al elegir una publicación se abre su ficha: texto, imagen, otras redes y, si los hay, comentarios o reseñas para contestar."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2",
				children: ["calendario", "lista"].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setView(item),
					className: `min-h-11 rounded-full px-4 text-sm capitalize ${view === item ? "bg-navy text-paper" : "bg-paper-2"}`,
					children: item === "calendario" ? "Calendario" : "Lista"
				}, item))
			}),
			view === "calendario" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl p-3 shadow-card sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Mes anterior",
								className: "flex h-11 w-11 items-center justify-center rounded-full bg-paper-2",
								onClick: () => {
									const next = new Date(cursor.year, cursor.month - 1, 1);
									setCursor({
										year: next.getFullYear(),
										month: next.getMonth()
									});
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "font-display text-2xl capitalize",
								children: [
									MONTHS[cursor.month],
									" ",
									cursor.year
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Mes siguiente",
								className: "flex h-11 w-11 items-center justify-center rounded-full bg-paper-2",
								onClick: () => {
									const next = new Date(cursor.year, cursor.month + 1, 1);
									setCursor({
										year: next.getFullYear(),
										month: next.getMonth()
									});
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 grid grid-cols-7 gap-1 text-center text-xs text-navy/45",
						children: [
							"L",
							"M",
							"X",
							"J",
							"V",
							"S",
							"D"
						].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: label }, label))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 grid grid-cols-7 gap-1",
						children: grid.map((number, index) => {
							if (!number) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}, `e-${index}`);
							const date = iso(cursor.year, cursor.month, number);
							const marks = dated.filter((item) => item.date === date).slice(0, 4);
							const on = date === day;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => chooseDay(date),
								className: `flex min-h-14 flex-col items-center justify-center rounded-2xl text-sm ${on ? "bg-navy text-paper" : date === todayIso ? "bg-paper-2 ring-1 ring-forest" : "bg-paper-2"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: number
								}), marks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-1 flex gap-1",
									children: marks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "h-1.5 w-1.5 rounded-full",
										style: { background: on ? "#F4EFE6" : item.network ? NETWORK_COLOR[item.network] : "#1F7A4D" }
									}, item.post.id))
								}) : null]
							}, date);
						})
					}),
					onDay.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: onDay.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setOpenId(item.post.id),
							className: `min-h-11 rounded-full px-3 text-sm ${openId === item.post.id ? "bg-forest text-paper" : "bg-paper-2"}`,
							children: item.post.channel
						}, item.post.id))
					}) : null
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-2",
				children: dated.slice().sort((a, b) => a.date.localeCompare(b.date)).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						setOpenId(item.post.id);
						if (item.date) setDay(item.date);
					},
					className: `flex min-h-14 w-full items-center gap-3 rounded-2xl bg-paper-2 px-3 text-left ${openId === item.post.id ? "ring-2 ring-navy" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-8 w-1.5 shrink-0 rounded-full",
						style: { background: item.network ? NETWORK_COLOR[item.network] : "#1C3D36" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block text-xs text-navy/50",
							children: [
								item.date || item.post.when,
								" · ",
								item.post.channel
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block truncate font-medium",
							children: item.post.title
						})]
					})]
				}) }, item.post.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: sheetRef,
				children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
					post: open.post,
					onOpen: setOpenId
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-navy/60",
					children: "Elige un día o una fila. La ficha se abre debajo, con el texto, la imagen y la respuesta si alguien ha escrito."
				})
			})
		]
	});
}
var refineReport = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0367d1a581c99f2818cadd01e678e72088d38d406509ef7cf0ff0a7275ac8dfc"));
function useReport() {
	const profile = useVis((s) => s.profile);
	const extraReviews = useVis((s) => s.extraReviews);
	return (0, import_react.useMemo)(() => {
		if (!profile) return null;
		return diagnose(effectiveProfile(profile, extraReviews));
	}, [profile, extraReviews]);
}
function Hoy({ onOpenLead }) {
	const profile = useVis((s) => s.profile);
	const tasks = useVis((s) => s.tasks);
	const leads = useVis((s) => s.leads);
	const checkins = useVis((s) => s.checkins);
	const addCheckin = useVis((s) => s.addCheckin);
	const report = useReport();
	const stats = leadStats(leads);
	const oldest = leads.filter(isStale).sort((a, b) => a.createdAt.localeCompare(b.createdAt))[0];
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
			oldest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl bg-clay-soft px-4 py-3 text-sm text-clay",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: stats.stale === 1 ? "Hay un contacto nuevo con más de 24 horas sin pasar a atendido." : `Hay ${stats.stale} contactos nuevos con más de 24 horas sin pasar a atendidos.` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onOpenLead(oldest.id),
					className: "mt-2 inline-flex min-h-11 items-center font-medium underline decoration-clay/40 underline-offset-4",
					children: ["Abrir a ", oldest.name]
				})]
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
function instagramOf(dossier) {
	return dossier?.socials?.find((item) => /instagram/i.test(item.network) || item.url.includes("instagram.com"))?.url ?? null;
}
function ListingAssist({ profile, reviewsUrl, instagram, reviews }) {
	const [edits, setEdits] = (0, import_react.useState)({});
	const google = reviewsUrl.trim() || "https://business.google.com/";
	const draft = [
		`${profile.name}, en ${profile.city}.`,
		profile.servicesListed ? "Los servicios están nombrados como los pediría un cliente." : "Falta nombrar los servicios como los pediría un cliente.",
		profile.hoursComplete ? "El horario está cerrado, sábado incluido." : "Falta cerrar el horario, sábado incluido.",
		profile.photos < 10 ? `Hay ${profile.photos} fotos. Conviene llegar a 10, reales y recientes.` : "Las fotos cubren el mínimo.",
		profile.hasWhatsapp ? "El contacto directo es WhatsApp." : "Conviene dejar el WhatsApp visible en la ficha."
	].join(" ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl shadow-card p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: "Google Business e Instagram"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-navy/70",
				children: "Semiautomático: preparamos el texto y abrimos la ficha o el perfil. No se publica solo. El automático pediría conectar la cuenta de Google y la de Instagram, y no están conectadas."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm",
				children: draft
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
						text: draft,
						label: "Copiar texto de la ficha"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://business.google.com/",
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-medium text-paper",
						children: "Crear o mejorar la ficha"
					}),
					reviewsUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: google,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium",
						children: "Ver la ficha pública"
					}) : null,
					instagram ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: instagram,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium",
						children: "Abrir Instagram"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "self-center text-sm text-navy/55",
						children: "No hay un perfil de Instagram enlazado."
					})
				]
			}),
			reviews.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 space-y-4",
				children: reviews.map((review) => {
					const key = `${review.author}-${review.text.slice(0, 24)}`;
					const reply = edits[key] ?? replyDraft(review.stars, review.author, profile);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-paper-2 p-4",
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
								className: "mt-2 text-sm text-navy/75",
								children: review.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-3 block text-sm",
								children: ["Respuesta, para pegar en Google", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: reply,
									onChange: (e) => setEdits((current) => ({
										...current,
										[key]: e.target.value
									})),
									rows: 3,
									className: "mt-2 w-full rounded-2xl bg-paper px-3 py-2"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { text: reply }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: review.url,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-medium",
									children: "Abrir la reseña"
								})]
							})
						]
					}, key);
				})
			}) : null
		]
	});
}
function Reputacion({ embedded = false }) {
	const profile = useVis((s) => s.profile);
	const reviews = useVis((s) => s.reviews);
	const reviewLink = useVis((s) => s.reviewLink);
	const setReviewLink = useVis((s) => s.setReviewLink);
	const setReply = useVis((s) => s.setReply);
	const markReplied = useVis((s) => s.markReplied);
	const addReviewLogged = useVis((s) => s.addReviewLogged);
	const extraReviews = useVis((s) => s.extraReviews);
	const dossier = useVis((s) => s.dossier);
	const report = useReport();
	const message = reviewRequest(profile, reviewLink);
	const pending = reviews.filter((r) => !r.replied);
	const matched = dossier && dossier.key === dossierKey(profile.name, profile.city) ? dossier : null;
	const instagram = instagramOf(matched);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [embedded ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Circuito de reputación"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `max-w-2xl text-navy/70 ${embedded ? "" : "mt-2"}`,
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
			matched ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, { dossier: matched }) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListingAssist, {
				profile,
				reviewsUrl: reviewLink.trim() || matched?.reviewsUrl || "",
				instagram,
				reviews: matched?.googleReviews ?? []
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
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, { text: review.suggestedReply }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: reviewLink.trim() || matched?.reviewsUrl || "https://business.google.com/",
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium",
										children: "Abrir Google"
									}),
									instagram ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: instagram,
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium",
										children: "Abrir Instagram"
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => markReplied(review.id),
										className: `min-h-11 rounded-full px-4 text-sm font-medium ${review.replied ? "bg-forest text-paper" : "bg-paper-2"}`,
										children: review.replied ? "Marcada como respondida" : "Marcar respondida"
									})
								]
							})
						]
					}, review.id))
				})
			] })
		]
	});
}
function Bandeja({ focusId, embedded = false }) {
	const profile = useVis((s) => s.profile);
	const leads = useVis((s) => s.leads);
	const dossier = useVis((s) => s.dossier);
	const setLeadStatus = useVis((s) => s.setLeadStatus);
	const addLead = useVis((s) => s.addLead);
	const removeLead = useVis((s) => s.removeLead);
	const setLeadReply = useVis((s) => s.setLeadReply);
	const setLeadContact = useVis((s) => s.setLeadContact);
	const [name, setName] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [contact, setContact] = (0, import_react.useState)("");
	const [channel, setChannel] = (0, import_react.useState)("whatsapp");
	const stats = leadStats(leads);
	const ordered = [...leads].sort((a, b) => Number(isStale(b)) - Number(isStale(a)));
	const matched = dossier && dossier.key === dossierKey(profile.name, profile.city) ? dossier : null;
	const links = {
		instagram: instagramOf(matched),
		website: matched?.evidence?.find((item) => item.field === "website" || item.field === "https")?.url ?? null
	};
	(0, import_react.useEffect)(() => {
		if (!focusId) return;
		document.getElementById(`lead-${focusId}`)?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}, [focusId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [embedded ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Bandeja"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `max-w-2xl text-navy/70 ${embedded ? "" : "mt-2"}`,
				children: "Quien escribe para pedir hora, precio o sitio. La respuesta se puede cambiar y abrir en el canal por el que llegó."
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
						note,
						contact
					});
					setName("");
					setNote("");
					setContact("");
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: contact,
						onChange: (e) => setContact(e.target.value),
						placeholder: "Teléfono, usuario o enlace",
						className: "min-h-12 rounded-2xl bg-paper-2 px-4 md:col-span-2",
						"aria-label": "Teléfono, usuario o enlace"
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
						id: `lead-${lead.id}`,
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-3 block text-sm",
								children: ["Teléfono, usuario o enlace de ese canal", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: lead.contact ?? "",
									onChange: (e) => setLeadContact(lead.id, e.target.value),
									placeholder: "600000000, @usuario o https://",
									className: "mt-2 min-h-12 w-full rounded-2xl bg-paper px-3"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "mt-3 block text-sm",
								children: ["Respuesta sugerida", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: lead.reply ?? leadReply(profile, lead),
									onChange: (e) => setLeadReply(lead.id, e.target.value),
									rows: 3,
									className: "mt-2 w-full rounded-2xl bg-paper px-3 py-2"
								})]
							}),
							stale ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-clay",
								children: "Lleva más de un día como nuevo. Conviene responder antes de pedir más contactos."
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CopyButton, {
										text: lead.reply ?? leadReply(profile, lead),
										label: "Copiar respuesta"
									}),
									(() => {
										const reply = lead.reply ?? leadReply(profile, lead);
										const target = channelTarget({
											channel: lead.channel,
											contact: lead.contact ?? "",
											reply
										}, links);
										return target ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: target.href,
											target: "_blank",
											rel: "noreferrer",
											className: "inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-medium text-paper",
											children: target.label
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "self-center text-sm text-navy/55",
											children: "Escribe el teléfono o el enlace para abrir el canal."
										});
									})(),
									LEAD_STATUS.map((status) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setLeadStatus(lead.id, status.id),
										className: `min-h-10 rounded-full px-3 text-sm ${lead.status === status.id ? "bg-forest text-paper" : "bg-paper-2"}`,
										children: status.label
									}, status.id))
								]
							})
						]
					}, lead.id);
				})
			})
		]
	});
}
function Responder({ focusId }) {
	const leads = useVis((s) => s.leads);
	const reviews = useVis((s) => s.reviews);
	const [tab, setTab] = (0, import_react.useState)(focusId ? "contactos" : "contactos");
	const waiting = leads.filter(isStale).length;
	const pending = reviews.filter((review) => !review.replied).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl",
				children: "Qué hay que contestar"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-2xl text-navy/70",
				children: "Dos cosas distintas. Un contacto es privado: pide hora, precio o sitio. Una reseña es pública: la lee quien todavía no te conoce. Lo escrito bajo una publicación se contesta en su ficha, en Contenido."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setTab("contactos"),
					className: `rounded-3xl p-4 text-left ${tab === "contactos" ? "bg-navy text-paper" : "bg-paper-2"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Contactos"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-sm ${tab === "contactos" ? "text-paper/75" : "text-navy/60"}`,
							children: "WhatsApp, llamada, Instagram o reserva."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-display text-3xl tabular-nums",
							children: waiting
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-sm ${tab === "contactos" ? "text-paper/75" : "text-navy/60"}`,
							children: "sin atender más de un día"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setTab("resenas"),
					className: `rounded-3xl p-4 text-left ${tab === "resenas" ? "bg-navy text-paper" : "bg-paper-2"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-medium",
							children: "Reseñas"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-sm ${tab === "resenas" ? "text-paper/75" : "text-navy/60"}`,
							children: "Opiniones públicas en Google."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-display text-3xl tabular-nums",
							children: pending
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-sm ${tab === "resenas" ? "text-paper/75" : "text-navy/60"}`,
							children: "sin respuesta"
						})
					]
				})]
			}),
			tab === "contactos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bandeja, {
				focusId,
				embedded: true
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reputacion, { embedded: true })
		]
	});
}
function Contenido() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Publicaciones, {});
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
				children: "Método: la búsqueda mira páginas públicas a partir del nombre. No entra en tu cuenta de Google ni en las redes. La puntuación usa lo que confirmas. Si un número está mal, cámbialo y se recalcula."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sources, {})
		]
	});
}
function Sources() {
	const dossier = useVis((s) => s.dossier);
	const profile = useVis((s) => s.profile);
	if (!dossier || !profile) return null;
	if (dossier.key !== dossierKey(profile.name, profile.city)) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-display text-2xl",
				children: "Lo que salió en internet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-navy/75",
				children: dossier.summary
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presence, { dossier })
			}),
			dossier.sources.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchButton, { profile })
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
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "text-sm text-navy/50 underline decoration-navy/20 underline-offset-4",
			onClick: () => setArmed(true),
			children: "Empezar de cero con otro negocio"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-navy/45",
			children: "Los diagnósticos guardados y los directorios del admin no se borran."
		})] })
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
		id: "contenido",
		label: "Contenido",
		icon: CalendarDays
	},
	{
		id: "responder",
		label: "Responder",
		icon: Inbox
	}
];
var MORE = [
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
	const [focusLead, setFocusLead] = (0, import_react.useState)(null);
	const profile = useVis((s) => s.profile);
	const extra = useVis((s) => s.extraReviews);
	const navigate = useNavigate();
	const score = diagnose(effectiveProfile(profile, extra)).total;
	function go(id) {
		setSection(id);
		setMore(false);
	}
	function openLead(id) {
		setFocusLead(id);
		setSection("responder");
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
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearchButton, { profile })
							}),
							section === "hoy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hoy, { onOpenLead: openLead }) : null,
							section === "plan" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plan, {}) : null,
							section === "responder" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Responder, { focusId: focusLead }) : null,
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
