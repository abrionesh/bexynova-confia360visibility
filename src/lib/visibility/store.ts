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
  type Lead,
  type LeadChannel,
  type LeadStatus,
  type PlanTask,
  type PostIdea,
  type PostMedia,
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
  hydrate: (data) =>
    set({
      ...empty,
      ...data,
      records: Array.isArray(data.records) ? data.records : [],
      dossier: data.dossier ?? null,
    }),
  applyProfile: (profile) => {
    const prev = get();
    const same = prev.profile ? sameBusiness(prev.profile, profile) : false;
    const fresh = buildTasks(profile);
    const done = new Set((same ? prev.tasks : []).filter((t) => t.done).map((t) => t.id));
    const kept = prev.dossier && prev.dossier.key === dossierKey(profile.name, profile.city) ? prev.dossier : null;
    const next: Data = {
      profile,
      tasks: fresh.map((task) => ({ ...task, done: done.has(task.id) })),
      leads: same && prev.leads.length ? prev.leads : buildLeads(profile),
      reviews: same && prev.reviews.length ? prev.reviews : buildReviews(profile),
      posts: same && prev.posts.length ? prev.posts : buildPosts(profile),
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
