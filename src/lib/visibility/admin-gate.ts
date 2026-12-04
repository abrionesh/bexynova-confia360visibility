const HASH = "4c92f7da67b9209077b9e24699368d8e39fc75b95c26a7a7d3162503e2a469d6";
const SESSION = "confia360-admin-session";

function hex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function same(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function passwordMatches(input: string) {
  const normalized = input
    .trim()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
  if (!normalized || typeof crypto === "undefined" || !crypto.subtle) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(normalized));
  return same(hex(digest), HASH);
}

export function adminOpen() {
  return typeof sessionStorage !== "undefined" && sessionStorage.getItem(SESSION) === "1";
}

export function openAdmin() {
  sessionStorage.setItem(SESSION, "1");
}

export function closeAdmin() {
  sessionStorage.removeItem(SESSION);
}
