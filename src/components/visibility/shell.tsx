import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, ChartColumn, Compass, FileText, Inbox, ListChecks, Menu, Star, Tags } from "lucide-react";
import { ScoreRing } from "@/components/visibility/bits";
import { ResearchButton } from "@/components/visibility/research";
import {
  Bandeja,
  Contenido,
  Hoy,
  Informe,
  Plan,
  Precios,
  Reputacion,
  ResetBlock,
  Resultados,
  type SectionId,
} from "@/components/visibility/sections";
import { diagnose, effectiveProfile } from "@/lib/visibility/model";
import { useVis } from "@/lib/visibility/store";

const PRIMARY: { id: SectionId; label: string; icon: typeof Compass }[] = [
  { id: "hoy", label: "Hoy", icon: Compass },
  { id: "plan", label: "Plan", icon: ListChecks },
  { id: "reputacion", label: "Reseñas", icon: Star },
  { id: "bandeja", label: "Bandeja", icon: Inbox },
];

const MORE: { id: SectionId; label: string; icon: typeof Compass }[] = [
  { id: "contenido", label: "Contenido", icon: CalendarDays },
  { id: "resultados", label: "Resultados", icon: ChartColumn },
  { id: "informe", label: "Informe", icon: FileText },
  { id: "precios", label: "Seguir", icon: Tags },
];

export function Shell() {
  const [section, setSection] = useState<SectionId>("hoy");
  const [more, setMore] = useState(false);
  const [focusLead, setFocusLead] = useState<string | null>(null);
  const profile = useVis((s) => s.profile)!;
  const extra = useVis((s) => s.extraReviews);
  const navigate = useNavigate();
  const score = diagnose(effectiveProfile(profile, extra)).total;

  function go(id: SectionId) {
    setSection(id);
    setMore(false);
  }

  function openLead(id: string) {
    setFocusLead(id);
    setSection("bandeja");
    setMore(false);
  }

  return (
    <div className="min-h-screen bg-paper text-navy md:grid md:grid-cols-[15rem_1fr]">
      <aside className="hidden border-r border-paper-2 md:flex md:flex-col md:px-4 md:py-6">
        <Link to="/" className="px-2 font-display text-2xl">
          Confía360
        </Link>
        <p className="px-2 text-xs tracking-widest text-navy/45 uppercase">Visibility</p>
        <nav className="mt-8 flex flex-col gap-1">
          {[...PRIMARY, ...MORE].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`flex min-h-11 items-center gap-2 rounded-2xl px-3 text-left text-sm ${section === item.id ? "bg-navy text-paper" : "text-navy/80"}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-paper-2 bg-paper/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="min-w-0">
            <p className="truncate font-display text-xl">{profile.name}</p>
            <p className="truncate text-sm text-navy/55">
              {profile.city} · {score}/100
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden min-h-11 rounded-full bg-paper-2 px-4 text-sm sm:inline"
              onClick={() => void navigate({ to: "/diagnostico", search: {} })}
            >
              Ajustar datos
            </button>
            <ScoreRing score={score} dense />
          </div>
        </header>

        <main className="px-4 py-6 pb-28 md:px-8 md:pb-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-6">
              <ResearchButton profile={profile} />
            </div>
            {section === "hoy" ? <Hoy onOpenLead={openLead} /> : null}
            {section === "plan" ? <Plan /> : null}
            {section === "reputacion" ? <Reputacion /> : null}
            {section === "bandeja" ? <Bandeja focusId={focusLead} /> : null}
            {section === "contenido" ? <Contenido /> : null}
            {section === "resultados" ? <Resultados /> : null}
            {section === "informe" ? <Informe onGo={go} /> : null}
            {section === "precios" ? <Precios /> : null}
            <div className="mt-6 sm:hidden">
              <button type="button" className="text-sm text-forest underline decoration-forest/30 underline-offset-4" onClick={() => void navigate({ to: "/diagnostico", search: {} })}>
                Ajustar los datos del diagnóstico
              </button>
            </div>
            <ResetBlock />
          </div>
        </main>
      </div>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-paper-2 bg-paper md:hidden">
        <ul className="grid grid-cols-5">
          {PRIMARY.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(item.id)}
                className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs ${section === item.id ? "text-forest" : "text-navy/55"}`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setMore((v) => !v)}
              className={`flex min-h-14 w-full flex-col items-center justify-center gap-1 text-xs ${MORE.some((m) => m.id === section) ? "text-forest" : "text-navy/55"}`}
            >
              <Menu className="h-5 w-5" />
              Más
            </button>
          </li>
        </ul>
      </nav>

      {more ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button type="button" aria-label="Cerrar" className="absolute inset-0 bg-navy/40" onClick={() => setMore(false)} />
          <div className="safe-bottom absolute inset-x-0 bottom-0 rounded-t-3xl bg-paper p-4">
            <p className="px-2 font-display text-2xl">Más</p>
            <ul className="mt-3">
              {MORE.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => go(item.id)} className="flex min-h-12 w-full items-center gap-3 rounded-2xl px-2 text-left">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}
