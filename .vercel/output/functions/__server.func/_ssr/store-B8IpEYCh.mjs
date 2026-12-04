import { i as __toESM } from "../_runtime.mjs";
import { E as leadReply, M as sameBusiness, P as seedCalendar, S as dossierKey, _ as buildPosts, f as adaptCopy, g as buildLeads, h as buildComments, v as buildReviews, x as diagnose, y as buildTasks } from "./model-0x2P62br.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as Copy, p as Check } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-B8IpEYCh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Mark({ className = "h-9 w-9" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 32 32",
		className,
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				width: "32",
				height: "32",
				rx: "8",
				fill: "currentColor"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M8 21c2.4-5.2 5.2-7.6 8-7.6s5.6 2.4 8 7.6",
				fill: "none",
				stroke: "var(--color-lime)",
				strokeWidth: "2.2",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "16",
				cy: "13.2",
				r: "1.7",
				fill: "var(--color-lime)"
			})
		]
	});
}
function Wordmark({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-2 ${light ? "text-paper" : "text-navy"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mark, { className: "h-8 w-8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-display text-xl leading-none",
				children: "Confía360"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-xs font-medium tracking-widest uppercase ${light ? "text-paper/70" : "text-navy/55"}`,
				children: "Visibility"
			})
		]
	});
}
function ScoreRing({ score, large = false, dense = false }) {
	const r = 58;
	const c = 2 * Math.PI * r;
	const offset = c * (1 - Math.max(0, Math.min(100, score)) / 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: large ? "relative h-40 w-40 shrink-0" : dense ? "relative h-14 w-14 shrink-0" : "relative h-24 w-24 shrink-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 140 140",
			className: "h-full w-full -rotate-90",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "70",
				cy: "70",
				r,
				fill: "none",
				stroke: "var(--color-paper-2)",
				strokeWidth: "10"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "70",
				cy: "70",
				r,
				fill: "none",
				stroke: "var(--color-forest)",
				strokeWidth: "10",
				strokeLinecap: "round",
				strokeDasharray: c,
				strokeDashoffset: offset
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-0 flex flex-col items-center justify-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `font-display tabular-nums text-navy ${large ? "text-5xl" : dense ? "text-lg" : "text-3xl"}`,
				children: score
			}), dense ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-navy/55",
				children: "de 100"
			})]
		})]
	});
}
function CopyButton({ text, label = "Copiar" }) {
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		className: "inline-flex min-h-11 items-center gap-2 rounded-full bg-paper-2 px-4 text-sm font-medium text-navy",
		onClick: async () => {
			try {
				await navigator.clipboard.writeText(text);
				setDone(true);
				window.setTimeout(() => setDone(false), 1600);
			} catch {
				setDone(false);
			}
		},
		children: [done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), done ? "Copiado" : label]
	});
}
function openWhatsApp(text) {
	window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}
var KEY = "confia360-visibility-v1";
var empty = {
	profile: null,
	tasks: [],
	leads: [],
	reviews: [],
	posts: [],
	events: [],
	comments: [],
	extraReviews: 0,
	checkins: [],
	interests: [],
	reviewLink: "",
	narrative: null,
	dossier: null,
	records: []
};
function snapshot(state) {
	return {
		profile: state.profile,
		tasks: state.tasks,
		leads: state.leads,
		reviews: state.reviews,
		posts: state.posts,
		events: Array.isArray(state.events) ? state.events : [],
		comments: Array.isArray(state.comments) ? state.comments : [],
		extraReviews: state.extraReviews,
		checkins: state.checkins,
		interests: state.interests,
		reviewLink: state.reviewLink,
		narrative: state.narrative,
		dossier: state.dossier ?? null,
		records: Array.isArray(state.records) ? state.records : []
	};
}
function save(state) {
	if (typeof localStorage === "undefined") return;
	localStorage.setItem(KEY, JSON.stringify(snapshot(state)));
}
function remember(records, profile, dossier) {
	const key = dossierKey(profile.name, profile.city);
	const next = {
		id: records.find((record) => dossierKey(record.profile.name, record.profile.city) === key)?.id ?? `dx-${Date.now()}`,
		savedAt: (/* @__PURE__ */ new Date()).toISOString(),
		profile,
		dossier,
		score: diagnose(profile).total
	};
	return [next, ...records.filter((record) => record.id !== next.id)].slice(0, 40);
}
var useVis = create((set, get) => ({
	...empty,
	hydrate: (data) => {
		const seededEvents = !Array.isArray(data.events);
		const events = seededEvents ? seedCalendar(Array.isArray(data.posts) ? data.posts : []) : data.events;
		const seededComments = !Array.isArray(data.comments);
		const comments = seededComments ? buildComments(Array.isArray(data.posts) ? data.posts : [], data.profile ?? {
			name: "el negocio",
			city: ""
		}) : data.comments;
		const next = {
			...empty,
			...data,
			records: Array.isArray(data.records) ? data.records : [],
			events,
			comments,
			dossier: data.dossier ?? null
		};
		set(next);
		if (seededEvents && events.length || seededComments && comments.length) save(next);
	},
	applyProfile: (profile) => {
		const prev = get();
		const same = prev.profile ? sameBusiness(prev.profile, profile) : false;
		const fresh = buildTasks(profile);
		const done = new Set((same ? prev.tasks : []).filter((t) => t.done).map((t) => t.id));
		const kept = prev.dossier && prev.dossier.key === dossierKey(profile.name, profile.city) ? prev.dossier : null;
		const posts = same && prev.posts.length ? prev.posts : buildPosts(profile);
		const next = {
			profile,
			tasks: fresh.map((task) => ({
				...task,
				done: done.has(task.id)
			})),
			leads: same && prev.leads.length ? prev.leads : buildLeads(profile),
			reviews: same && prev.reviews.length ? prev.reviews : buildReviews(profile),
			posts,
			events: same && prev.events?.length ? prev.events : seedCalendar(posts),
			comments: same && prev.comments?.length ? prev.comments : buildComments(posts, profile),
			extraReviews: same ? prev.extraReviews : 0,
			checkins: same ? prev.checkins : [],
			interests: same ? prev.interests : [],
			reviewLink: same ? prev.reviewLink : "",
			narrative: same ? prev.narrative : null,
			dossier: kept,
			records: remember(prev.records ?? [], profile, kept)
		};
		set(next);
		save(next);
	},
	toggleTask: (id) => {
		const next = {
			...snapshot(get()),
			tasks: get().tasks.map((t) => t.id === id ? {
				...t,
				done: !t.done
			} : t)
		};
		set(next);
		save(next);
	},
	setLeadStatus: (id, status) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.map((l) => l.id === id ? {
				...l,
				status
			} : l)
		};
		set(next);
		save(next);
	},
	addLead: (input) => {
		const profile = get().profile;
		const name = input.name.trim();
		if (!name || !profile) return;
		const note = input.note.trim();
		const lead = {
			id: `lead-${Date.now()}`,
			name,
			channel: input.channel,
			note,
			contact: input.contact.trim(),
			reply: leadReply(profile, {
				name,
				note,
				channel: input.channel
			}),
			status: "nuevo",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		const next = {
			...snapshot(get()),
			leads: [lead, ...get().leads]
		};
		set(next);
		save(next);
	},
	removeLead: (id) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.filter((l) => l.id !== id)
		};
		set(next);
		save(next);
	},
	setLeadReply: (id, text) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.map((l) => l.id === id ? {
				...l,
				reply: text
			} : l)
		};
		set(next);
		save(next);
	},
	setLeadContact: (id, contact) => {
		const next = {
			...snapshot(get()),
			leads: get().leads.map((l) => l.id === id ? {
				...l,
				contact
			} : l)
		};
		set(next);
		save(next);
	},
	setReply: (id, text) => {
		const next = {
			...snapshot(get()),
			reviews: get().reviews.map((r) => r.id === id ? {
				...r,
				suggestedReply: text
			} : r)
		};
		set(next);
		save(next);
	},
	markReplied: (id) => {
		const next = {
			...snapshot(get()),
			reviews: get().reviews.map((r) => r.id === id ? {
				...r,
				replied: !r.replied
			} : r)
		};
		set(next);
		save(next);
	},
	togglePost: (id) => {
		const next = {
			...snapshot(get()),
			posts: get().posts.map((p) => p.id === id ? {
				...p,
				approved: !p.approved
			} : p)
		};
		set(next);
		save(next);
	},
	addPostMedia: (postId, item) => {
		const next = {
			...snapshot(get()),
			posts: get().posts.map((post) => post.id === postId ? {
				...post,
				media: [...post.media ?? [], item].slice(0, 6)
			} : post)
		};
		set(next);
		save(next);
	},
	removePostMedia: (postId, mediaId) => {
		const next = {
			...snapshot(get()),
			posts: get().posts.map((post) => post.id === postId ? {
				...post,
				media: (post.media ?? []).filter((item) => item.id !== mediaId)
			} : post)
		};
		set(next);
		save(next);
	},
	addEvent: (input) => {
		const title = input.title.trim();
		if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return;
		const event = {
			id: `cal-${Date.now()}`,
			date: input.date,
			title,
			kind: input.kind,
			note: input.note.trim(),
			postId: null
		};
		const next = {
			...snapshot(get()),
			events: [...get().events ?? [], event]
		};
		set(next);
		save(next);
	},
	updateEvent: (id, patch) => {
		const next = {
			...snapshot(get()),
			events: (get().events ?? []).map((event) => event.id === id ? {
				...event,
				...patch
			} : event)
		};
		set(next);
		save(next);
	},
	removeEvent: (id) => {
		const next = {
			...snapshot(get()),
			events: (get().events ?? []).filter((event) => event.id !== id)
		};
		set(next);
		save(next);
	},
	addVariant: (postId, channel, date) => {
		const profile = get().profile;
		const source = get().posts.find((post) => post.id === postId);
		if (!profile || !source || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
		const taken = new Set((get().events ?? []).filter((event) => event.date === date && event.postId).map((event) => get().posts.find((post) => post.id === event.postId)?.channel));
		if (taken.has(channel) && source.channel === channel) return;
		if ([...taken].includes(channel)) return;
		const adapted = adaptCopy(source, channel, profile);
		const id = `post-${Date.now()}`;
		const post = {
			id,
			when: source.when,
			channel,
			format: adapted.format,
			title: adapted.title,
			copy: adapted.copy,
			photoHint: source.photoHint,
			approved: false,
			media: source.media ?? []
		};
		const event = {
			id: `cal-${id}`,
			date,
			title: adapted.title,
			kind: "contenido",
			note: channel,
			postId: id
		};
		const next = {
			...snapshot(get()),
			posts: [...get().posts, post],
			events: [...get().events ?? [], event]
		};
		set(next);
		save(next);
	},
	setCommentReply: (id, text) => {
		const next = {
			...snapshot(get()),
			comments: (get().comments ?? []).map((comment) => comment.id === id ? {
				...comment,
				reply: text
			} : comment)
		};
		set(next);
		save(next);
	},
	markComment: (id) => {
		const next = {
			...snapshot(get()),
			comments: (get().comments ?? []).map((comment) => comment.id === id ? {
				...comment,
				replied: !comment.replied
			} : comment)
		};
		set(next);
		save(next);
	},
	setReviewLink: (link) => {
		const next = {
			...snapshot(get()),
			reviewLink: link
		};
		set(next);
		save(next);
	},
	addCheckin: (note) => {
		const clean = note.trim();
		if (!clean) return;
		const next = {
			...snapshot(get()),
			checkins: [{
				id: `c-${Date.now()}`,
				at: (/* @__PURE__ */ new Date()).toISOString(),
				note: clean
			}, ...get().checkins].slice(0, 12)
		};
		set(next);
		save(next);
	},
	addReviewLogged: () => {
		const next = {
			...snapshot(get()),
			extraReviews: get().extraReviews + 1
		};
		set(next);
		save(next);
	},
	toggleInterest: (id) => {
		const has = get().interests.includes(id);
		const next = {
			...snapshot(get()),
			interests: has ? get().interests.filter((x) => x !== id) : [...get().interests, id]
		};
		set(next);
		save(next);
	},
	setNarrative: (narrative) => {
		const next = {
			...snapshot(get()),
			narrative
		};
		set(next);
		save(next);
	},
	setDossier: (dossier) => {
		const next = {
			...snapshot(get()),
			dossier
		};
		set(next);
		save(next);
	},
	removeRecord: (id) => {
		const next = {
			...snapshot(get()),
			records: (get().records ?? []).filter((record) => record.id !== id)
		};
		set(next);
		save(next);
	},
	reset: () => {
		const next = {
			...empty,
			records: get().records ?? []
		};
		set(next);
		save(next);
	}
}));
var hydrated = false;
function readStored() {
	if (typeof localStorage === "undefined") return null;
	const raw = localStorage.getItem(KEY);
	if (!raw) return null;
	try {
		const data = JSON.parse(raw);
		if (!data || typeof data !== "object") return null;
		return {
			...empty,
			...data
		};
	} catch {
		return null;
	}
}
function useVisibilityReady() {
	const hydrate = useVis((s) => s.hydrate);
	const [ready, setReady] = (0, import_react.useState)(hydrated);
	(0, import_react.useEffect)(() => {
		if (!hydrated) {
			const stored = readStored();
			if (stored) hydrate(stored);
			hydrated = true;
		}
		setReady(true);
	}, [hydrate]);
	return ready;
}
//#endregion
export { useVis as a, openWhatsApp as i, ScoreRing as n, useVisibilityReady as o, Wordmark as r, CopyButton as t };
