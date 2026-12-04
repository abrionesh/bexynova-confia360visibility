import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="8" fill="currentColor" />
      <path
        d="M8 21c2.4-5.2 5.2-7.6 8-7.6s5.6 2.4 8 7.6"
        fill="none"
        stroke="var(--color-lime)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="13.2" r="1.7" fill="var(--color-lime)" />
    </svg>
  );
}

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 ${light ? "text-paper" : "text-navy"}`}>
      <Mark className="h-8 w-8" />
      <span className="font-display text-xl leading-none">Confía360</span>
      <span className={`text-xs font-medium tracking-widest uppercase ${light ? "text-paper/70" : "text-navy/55"}`}>
        Visibility
      </span>
    </span>
  );
}

export function ScoreRing({ score, large = false, dense = false }: { score: number; large?: boolean; dense?: boolean }) {
  const r = 58;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - Math.max(0, Math.min(100, score)) / 100);
  const box = large ? "relative h-40 w-40 shrink-0" : dense ? "relative h-14 w-14 shrink-0" : "relative h-24 w-24 shrink-0";
  const num = large ? "text-5xl" : dense ? "text-lg" : "text-3xl";
  return (
    <div className={box}>
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle cx="70" cy="70" r={r} fill="none" stroke="var(--color-paper-2)" strokeWidth="10" />
        <circle
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke="var(--color-forest)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-display tabular-nums text-navy ${num}`}>{score}</span>
        {dense ? null : <span className="text-xs text-navy/55">de 100</span>}
      </div>
    </div>
  );
}

export function CopyButton({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-paper-2 px-4 text-sm font-medium text-navy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          window.setTimeout(() => setDone(false), 1600);
        } catch {
          setDone(false);
        }
      }}
    >
      {done ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {done ? "Copiado" : label}
    </button>
  );
}

export function openWhatsApp(text: string) {
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
}
