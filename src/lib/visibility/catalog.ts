import { useEffect, useState } from "react";
import { SECTORS, type SectorId } from "@/lib/visibility/model";

export type DirectoryEntry = {
  id: string;
  name: string;
  host: string;
  sector: SectorId | null;
};

const KEY = "confia360-visibility-catalog-v2";

export const DEFAULT_DIRECTORIES: DirectoryEntry[] = [
  { id: "google", name: "Google", host: "google.com", sector: null },
  { id: "gbusiness", name: "Google Business", host: "business.google.com", sector: null },
  { id: "gmaps", name: "Google Maps", host: "maps.google.com", sector: null },
  { id: "bing", name: "Bing", host: "bing.com", sector: null },
  { id: "ddg", name: "DuckDuckGo", host: "duckduckgo.com", sector: null },
  { id: "wiki", name: "Wikipedia", host: "en.wikipedia.org", sector: null },
  { id: "amarillas", name: "Páginas Amarillas", host: "paginasamarillas.es", sector: null },
  { id: "instagram", name: "Instagram", host: "instagram.com", sector: null },
  { id: "facebook", name: "Facebook", host: "facebook.com", sector: null },
  { id: "tiktok", name: "TikTok", host: "tiktok.com", sector: null },
  { id: "linkedin", name: "LinkedIn", host: "linkedin.com", sector: null },
  { id: "youtube", name: "YouTube", host: "youtube.com", sector: null },
  { id: "getafem", name: "Getafe", host: "getafem.es", sector: null },
  { id: "debate", name: "El Debate", host: "eldebate.com", sector: null },
  { id: "getafecentral", name: "Getafe Central", host: "getafecentral.com", sector: null },
  { id: "doctoralia", name: "Doctoralia", host: "doctoralia.es", sector: "clinica" },
  { id: "topdoctors", name: "Top Doctors", host: "topdoctors.es", sector: "clinica" },
  { id: "tripadvisor", name: "Tripadvisor", host: "tripadvisor.es", sector: "restaurante" },
  { id: "thefork", name: "TheFork", host: "thefork.es", sector: "restaurante" },
  { id: "gastro", name: "Confía360 Gastromark", host: "asexiaconfia360gastromark.grok.me", sector: "restaurante" },
  { id: "treatwell", name: "Treatwell", host: "treatwell.es", sector: "peluqueria" },
  { id: "habitissimo", name: "Habitissimo", host: "habitissimo.es", sector: "reformas" },
];

export function cleanHost(input: string): string | null {
  const host = input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/\/.*$/, "")
    .replace(/^www\./, "");
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host) || host.length > 80) return null;
  return host;
}

function sanitize(value: unknown): DirectoryEntry[] {
  if (!Array.isArray(value)) return DEFAULT_DIRECTORIES;
  const sectors = new Set(SECTORS.map((s) => s.id));
  const out: DirectoryEntry[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    const host = cleanHost(String(row.host ?? ""));
    const name = String(row.name ?? "").trim().slice(0, 80);
    if (!host || !name) continue;
    const sectorRaw = row.sector;
    const sector = sectorRaw === null || sectorRaw === "" ? null : sectors.has(sectorRaw as SectorId) ? (sectorRaw as SectorId) : null;
    if (sectorRaw && sectorRaw !== sector && sectorRaw !== null) continue;
    if (out.some((entry) => entry.host === host && entry.sector === sector)) continue;
    out.push({ id: String(row.id ?? host).slice(0, 40), name, host, sector });
  }
  return out.length ? out : DEFAULT_DIRECTORIES;
}

export function hostsFor(entries: DirectoryEntry[], sector: SectorId): string[] {
  const sectorHosts = entries.filter((entry) => entry.sector === sector).map((entry) => entry.host);
  const general = entries.filter((entry) => entry.sector === null).map((entry) => entry.host);
  return [...new Set([...sectorHosts, ...general])].slice(0, 18);
}

export function useCatalog() {
  const [entries, setEntries] = useState<DirectoryEntry[]>(DEFAULT_DIRECTORIES);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setEntries(sanitize(JSON.parse(raw)));
    } catch {
      setEntries(DEFAULT_DIRECTORIES);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(entries));
  }, [entries, ready]);

  function add(input: { name: string; host: string; sector: SectorId | null }) {
    const host = cleanHost(input.host);
    const name = input.name.trim().slice(0, 80);
    if (!host || !name) return "Escribe un nombre y un dominio, por ejemplo doctoralia.es";
    if (entries.some((entry) => entry.host === host && entry.sector === input.sector)) return "Ese dominio ya está en esta lista.";
    setEntries((prev) => [...prev, { id: `dir-${Date.now()}`, name, host, sector: input.sector }]);
    return "";
  }

  function remove(id: string) {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }

  function restore() {
    setEntries(DEFAULT_DIRECTORIES);
  }

  return { entries, ready, add, remove, restore };
}
