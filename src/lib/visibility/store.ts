import { useEffect, useState } from "react";
import { create } from "zustand";
import {
  buildLeads,
  buildPosts,
  buildReviews,
  buildTasks,
  diagnose,
  dossierKey,
  leadReply,
  sameBusiness,
  seedCalendar,
  adaptCopy,
  buildComments,
  type Lead,
  type LeadChannel,
  type LeadStatus,
  type PlanTask,
  type PostIdea,
  type PostMedia,
  type CalendarEvent,
  type PostComment,
  type Profile,
  type ReviewItem,
  type WebDossier,
} from "@/lib/visibility/model";

const KEY = "confia360-visibility-v1";

export type Checkin = { id: string; at: string; note: string };

export type Narrative = { key: string; text: string };

export type DiagnosisRecord = {
  id: string;
  savedAt: string;
  profile: Profile;
  dossier: WebDossier | null;
  score: number;
};

export type Data = {
  profile: Profile | null;
  tasks: PlanTask[];
  leads: Lead[];
  reviews: ReviewItem[];
  posts: PostIdea[];
  events: CalendarEvent[];
  comments: PostComment[];
  extraReviews: number;
  checkins: Checkin[];
  interests: string[];
  reviewLink: string;
  narrative: Narrative | null;
  dossier: WebDossier | null;
  records: DiagnosisRecord[];
};

const empty: Data = {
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
  records: [],
};

function snapshot(state: Data): Data {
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
    records: Array.isArray(state.records) ? state.records : [],
  };
}

function save(state: Data) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(snapshot(state)));
}

function remember(records: DiagnosisRecord[], profile: Profile, dossier: WebDossier | null): DiagnosisRecord[] {
  const key = dossierKey(profile.name, profile.city);
  const prev = records.find((record) => dossierKey(record.profile.name, record.profile.city) === key);
  const next: DiagnosisRecord = {
    id: prev?.id ?? `dx-${Date.now()}`,
    savedAt: new Date().toISOString(),
    profile,
    dossier,
    score: diagnose(profile).total,
  };
  return [next, ...records.filter((record) => record.id !== next.id)].slice(0, 40);
}

type Actions = {
  hydrate: (data: Data) => void;
  applyProfile: (profile: Profile) => void;
  toggleTask: (id: string) => void;
  setLeadStatus: (id: string, status: LeadStatus) => void;
  addLead: (input: { name: string; channel: LeadChannel; note: string; contact: string }) => void;
  removeLead: (id: string) => void;
  setLeadReply: (id: string, text: string) => void;
  setLeadContact: (id: string, contact: string) => void;
  setReply: (id: string, text: string) => void;
  markReplied: (id: string) => void;
  togglePost: (id: string) => void;
  addPostMedia: (postId: string, item: PostMedia) => void;
  removePostMedia: (postId: string, mediaId: string) => void;
  addEvent: (input: { date: string; title: string; kind: CalendarEvent["kind"]; note: string }) => void;
  updateEvent: (id: string, patch: Partial<Pick<CalendarEvent, "date" | "title" | "kind" | "note">>) => void;
  removeEvent: (id: string) => void;
  addVariant: (postId: string, channel: string, date: string) => void;
  setCommentReply: (id: string, text: string) => void;
  markComment: (id: string) => void;
  setReviewLink: (link: string) => void;
  addCheckin: (note: string) => void;
  addReviewLogged: () => void;
  toggleInterest: (id: string) => void;
  setNarrative: (narrative: Narrative) => void;
  setDossier: (dossier: WebDossier | null) => void;
  removeRecord: (id: string) => void;
  reset: () => void;
};

export const useVis = create<Data & Actions>((set, get) => ({
  ...empty,
  hydrate: (data) => {
    const seededEvents = !Array.isArray(data.events);
    const events = seededEvents ? seedCalendar(Array.isArray(data.posts) ? data.posts : []) : data.events;
    const seededComments = !Array.isArray(data.comments);
    const comments = seededComments ? buildComments(Array.isArray(data.posts) ? data.posts : [], data.profile ?? { name: "el negocio", city: "" }) : data.comments;
    const next = {
      ...empty,
      ...data,
      records: Array.isArray(data.records) ? data.records : [],
      events,
      comments,
      dossier: data.dossier ?? null,
    };
    set(next);
    if ((seededEvents && events.length) || (seededComments && comments.length)) save(next);
  },
  applyProfile: (profile) => {
    const prev = get();
    const same = prev.profile ? sameBusiness(prev.profile, profile) : false;
    const fresh = buildTasks(profile);
    const done = new Set((same ? prev.tasks : []).filter((t) => t.done).map((t) => t.id));
    const kept = prev.dossier && prev.dossier.key === dossierKey(profile.name, profile.city) ? prev.dossier : null;
    const posts = same && prev.posts.length ? prev.posts : buildPosts(profile);
    const next: Data = {
      profile,
      tasks: fresh.map((task) => ({ ...task, done: done.has(task.id) })),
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
      records: remember(prev.records ?? [], profile, kept),
    };
    set(next);
    save(next);
  },
  toggleTask: (id) => {
    const next = { ...snapshot(get()), tasks: get().tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) };
    set(next);
    save(next);
  },
  setLeadStatus: (id, status) => {
    const next = {
      ...snapshot(get()),
      leads: get().leads.map((l) => (l.id === id ? { ...l, status } : l)),
    };
    set(next);
    save(next);
  },
  addLead: (input) => {
    const profile = get().profile;
    const name = input.name.trim();
    if (!name || !profile) return;
    const note = input.note.trim();
    const lead: Lead = {
      id: `lead-${Date.now()}`,
      name,
      channel: input.channel,
      note,
      contact: input.contact.trim(),
      reply: leadReply(profile, { name, note, channel: input.channel }),
      status: "nuevo",
      createdAt: new Date().toISOString(),
    };
    const next = { ...snapshot(get()), leads: [lead, ...get().leads] };
    set(next);
    save(next);
  },
  removeLead: (id) => {
    const next = { ...snapshot(get()), leads: get().leads.filter((l) => l.id !== id) };
    set(next);
    save(next);
  },
  setLeadReply: (id, text) => {
    const next = {
      ...snapshot(get()),
      leads: get().leads.map((l) => (l.id === id ? { ...l, reply: text } : l)),
    };
    set(next);
    save(next);
  },
  setLeadContact: (id, contact) => {
    const next = {
      ...snapshot(get()),
      leads: get().leads.map((l) => (l.id === id ? { ...l, contact } : l)),
    };
    set(next);
    save(next);
  },
  setReply: (id, text) => {
    const next = {
      ...snapshot(get()),
      reviews: get().reviews.map((r) => (r.id === id ? { ...r, suggestedReply: text } : r)),
    };
    set(next);
    save(next);
  },
  markReplied: (id) => {
    const next = {
      ...snapshot(get()),
      reviews: get().reviews.map((r) => (r.id === id ? { ...r, replied: !r.replied } : r)),
    };
    set(next);
    save(next);
  },
  togglePost: (id) => {
    const next = {
      ...snapshot(get()),
      posts: get().posts.map((p) => (p.id === id ? { ...p, approved: !p.approved } : p)),
    };
    set(next);
    save(next);
  },
  addPostMedia: (postId, item) => {
    const next = {
      ...snapshot(get()),
      posts: get().posts.map((post) =>
        post.id === postId ? { ...post, media: [...(post.media ?? []), item].slice(0, 6) } : post,
      ),
    };
    set(next);
    save(next);
  },
  removePostMedia: (postId, mediaId) => {
    const next = {
      ...snapshot(get()),
      posts: get().posts.map((post) =>
        post.id === postId ? { ...post, media: (post.media ?? []).filter((item) => item.id !== mediaId) } : post,
      ),
    };
    set(next);
    save(next);
  },
  addEvent: (input) => {
    const title = input.title.trim();
    if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return;
    const event: CalendarEvent = {
      id: `cal-${Date.now()}`,
      date: input.date,
      title,
      kind: input.kind,
      note: input.note.trim(),
      postId: null,
    };
    const next = { ...snapshot(get()), events: [...(get().events ?? []), event] };
    set(next);
    save(next);
  },
  updateEvent: (id, patch) => {
    const next = {
      ...snapshot(get()),
      events: (get().events ?? []).map((event) => (event.id === id ? { ...event, ...patch } : event)),
    };
    set(next);
    save(next);
  },
  removeEvent: (id) => {
    const next = { ...snapshot(get()), events: (get().events ?? []).filter((event) => event.id !== id) };
    set(next);
    save(next);
  },
  addVariant: (postId, channel, date) => {
    const profile = get().profile;
    const source = get().posts.find((post) => post.id === postId);
    if (!profile || !source || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    const taken = new Set(
      (get().events ?? [])
        .filter((event) => event.date === date && event.postId)
        .map((event) => get().posts.find((post) => post.id === event.postId)?.channel),
    );
    if (taken.has(channel) && source.channel === channel) return;
    if ([...taken].includes(channel)) return;
    const adapted = adaptCopy(source, channel as Parameters<typeof adaptCopy>[1], profile);
    const id = `post-${Date.now()}`;
    const post: PostIdea = {
      id,
      when: source.when,
      channel,
      format: adapted.format,
      title: adapted.title,
      copy: adapted.copy,
      photoHint: source.photoHint,
      approved: false,
      media: source.media ?? [],
    };
    const event: CalendarEvent = {
      id: `cal-${id}`,
      date,
      title: adapted.title,
      kind: "contenido",
      note: channel,
      postId: id,
    };
    const next = { ...snapshot(get()), posts: [...get().posts, post], events: [...(get().events ?? []), event] };
    set(next);
    save(next);
  },
  setCommentReply: (id, text) => {
    const next = {
      ...snapshot(get()),
      comments: (get().comments ?? []).map((comment) => (comment.id === id ? { ...comment, reply: text } : comment)),
    };
    set(next);
    save(next);
  },
  markComment: (id) => {
    const next = {
      ...snapshot(get()),
      comments: (get().comments ?? []).map((comment) => (comment.id === id ? { ...comment, replied: !comment.replied } : comment)),
    };
    set(next);
    save(next);
  },
  setReviewLink: (link) => {
    const next = { ...snapshot(get()), reviewLink: link };
    set(next);
    save(next);
  },
  addCheckin: (note) => {
    const clean = note.trim();
    if (!clean) return;
    const next = {
      ...snapshot(get()),
      checkins: [{ id: `c-${Date.now()}`, at: new Date().toISOString(), note: clean }, ...get().checkins].slice(0, 12),
    };
    set(next);
    save(next);
  },
  addReviewLogged: () => {
    const next = { ...snapshot(get()), extraReviews: get().extraReviews + 1 };
    set(next);
    save(next);
  },
  toggleInterest: (id) => {
    const has = get().interests.includes(id);
    const next = {
      ...snapshot(get()),
      interests: has ? get().interests.filter((x) => x !== id) : [...get().interests, id],
    };
    set(next);
    save(next);
  },
  setNarrative: (narrative) => {
    const next = { ...snapshot(get()), narrative };
    set(next);
    save(next);
  },
  setDossier: (dossier) => {
    const next = { ...snapshot(get()), dossier };
    set(next);
    save(next);
  },
  removeRecord: (id) => {
    const next = { ...snapshot(get()), records: (get().records ?? []).filter((record) => record.id !== id) };
    set(next);
    save(next);
  },
  reset: () => {
    const next = { ...empty, records: get().records ?? [] };
    set(next);
    save(next);
  },
}));

let hydrated = false;

export function readStored(): Data | null {
  if (typeof localStorage === "undefined") return null;
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Partial<Data>;
    if (!data || typeof data !== "object") return null;
    return { ...empty, ...data };
  } catch {
    return null;
  }
}

export function useVisibilityReady() {
  const hydrate = useVis((s) => s.hydrate);
  const [ready, setReady] = useState(hydrated);
  useEffect(() => {
    if (!hydrated) {
      const stored = readStored();
      if (stored) hydrate(stored);
      hydrated = true;
    }
    setReady(true);
  }, [hydrate]);
  return ready;
}
