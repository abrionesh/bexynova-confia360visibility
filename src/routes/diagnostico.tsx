import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Wordmark } from "@/components/visibility/bits";
import { Presence } from "@/components/visibility/presence";
import { hostsFor, useCatalog } from "@/lib/visibility/catalog";
import {
  BLANK,
  EXAMPLE,
  SECTORS,
  SIZES,
  applySignals,
  dossierKey,
  sourceLabel,
  type Profile,
  type SectorId,
  type SizeId,
} from "@/lib/visibility/model";
import { lookupBusiness } from "@/lib/visibility/lookup.functions";
import { useVis, useVisibilityReady } from "@/lib/visibility/store";

export const Route = createFileRoute("/diagnostico")({
  validateSearch: (search: Record<string, unknown>): { caso?: "getafe" } =>
    search.caso === "getafe" ? { caso: "getafe" } : {},
  component: DiagnosticoPage,
});

const STEPS = ["Negocio", "Ficha", "Contacto", "Zona"];

function DiagnosticoPage() {
  const search = Route.useSearch();
  const ready = useVisibilityReady();
  const existing = useVis((s) => s.profile);
  const applyProfile = useVis((s) => s.applyProfile);
  const setDossier = useVis((s) => s.setDossier);
  const dossier = useVis((s) => s.dossier);
  const { entries } = useCatalog();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [searching, setSearching] = useState(false);
  const [draft, setDraft] = useState<Profile | null>(search.caso === "getafe" ? EXAMPLE : null);

  useEffect(() => {
    if (draft || !ready) return;
    setDraft(existing ?? BLANK);
  }, [draft, ready, existing]);

  useEffect(() => {
    if (step !== 4 || !draft) return;
    const timer = window.setTimeout(() => {
      applyProfile(draft);
      void navigate({ to: "/espacio" });
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [step, draft, applyProfile, navigate]);

  if (!draft) return <main className="min-h-screen bg-paper" />;

  const evidence =
    dossier && dossier.key === dossierKey(draft.name, draft.city) ? (dossier.evidence ?? []) : [];
  const cite = (field: string) => evidence.find((item) => item.field === field);

  function patch(partial: Partial<Profile>) {
    setDraft((prev) => (prev ? { ...prev, ...partial } : prev));
  }

  function next() {
    if (!draft || searching) return;
    if (step === 0) {
      if (draft.name.trim().length < 2 || draft.city.trim().length < 2) {
        setError("Hace falta el nombre del local y la ciudad.");
        return;
      }
      const key = dossierKey(draft.name, draft.city);
      if (dossier?.key === key) {
        setError("");
        setStep(1);
        return;
      }
      void runSearch(draft);
      return;
    }
    setError("");
    setStep((s) => Math.min(4, s + 1));
  }

  async function runSearch(current: Profile) {
    setSearching(true);
    setError("");
    try {
      const res = await lookupBusiness({
        data: {
          name: current.name.trim(),
          city: current.city.trim(),
          sites: hostsFor(entries, current.sector),
        },
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDraft(applySignals(current, res.signals));
      setDossier(res.dossier);
      setStep(1);
    } catch {
      setError("La búsqueda no ha respondido. Puedes seguir y completar los datos a mano.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper text-navy">
      <header className="mx-auto flex max-w-xl items-center justify-between px-5 py-5">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-navy/70">
          <ArrowLeft className="h-4 w-4" />
          Inicio
        </Link>
        <Wordmark />
      </header>

      <main className="mx-auto max-w-xl px-5 pb-28">
        {step < 4 ? (
          <>
            <p className="text-xs font-medium tracking-widest text-navy/50 uppercase">
              Paso {step + 1} de 4 · {STEPS[step]}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {STEPS.map((label, index) => (
                <span key={label} className={`h-1 rounded-full ${index <= step ? "bg-forest" : "bg-paper-2"}`} />
              ))}
            </div>
          </>
        ) : null}

        {step === 0 ? (
          <section className="mt-8">
            <h1 className="font-display text-4xl">¿De qué local hablamos?</h1>
            <p className="mt-3 text-navy/70">
              Con el nombre buscamos en internet lo que haya público: ficha, reseñas, web y redes. Luego lo confirmas.
            </p>
            <label className="mt-8 block">
              <span className="text-sm font-medium">Nombre</span>
              <input
                value={draft.name}
                onChange={(e) => patch({ name: e.target.value })}
                className="mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4"
                placeholder="Peluquería Luna"
                autoComplete="organization"
              />
            </label>
            <label className="mt-4 block">
              <span className="text-sm font-medium">Ciudad o barrio</span>
              <input
                value={draft.city}
                onChange={(e) => patch({ city: e.target.value })}
                className="mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4"
                placeholder="Getafe"
                autoComplete="address-level2"
              />
            </label>
            <fieldset className="mt-6">
              <legend className="text-sm font-medium">Sector</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {SECTORS.map((sector) => (
                  <button
                    key={sector.id}
                    type="button"
                    aria-pressed={draft.sector === sector.id}
                    onClick={() => patch({ sector: sector.id as SectorId })}
                    className={`min-h-11 rounded-full px-4 text-sm ${draft.sector === sector.id ? "bg-forest text-paper" : "bg-paper-2 text-navy"}`}
                  >
                    {sector.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="mt-6">
              <legend className="text-sm font-medium">Tamaño</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {SIZES.map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    aria-pressed={draft.size === size.id}
                    onClick={() => patch({ size: size.id as SizeId })}
                    className={`min-h-16 rounded-2xl px-3 py-2 text-left ${draft.size === size.id ? "bg-forest text-paper" : "bg-paper-2"}`}
                  >
                    <span className="block font-medium">{size.label}</span>
                    <span className={`text-sm ${draft.size === size.id ? "text-paper/75" : "text-navy/60"}`}>{size.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <button
              type="button"
              className="mt-6 text-sm text-forest underline decoration-forest/30 underline-offset-4"
              onClick={() => setDraft(EXAMPLE)}
            >
              Rellenar con Peluquería Luna, un caso de Getafe
            </button>
            {dossier?.key === dossierKey(draft.name, draft.city) ? (
              <button
                type="button"
                className="mt-3 block text-sm text-navy/60 underline decoration-navy/20 underline-offset-4"
                onClick={() => void runSearch(draft)}
              >
                Volver a buscar este local
              </button>
            ) : null}
          </section>
        ) : null}

        {step === 1 ? (
          <section className="mt-8 space-y-6">
            <div>
              <h1 className="font-display text-4xl">Lo que aparece en internet</h1>
              <p className="mt-3 text-navy/70">
                Sale de páginas públicas. No entra en ninguna cuenta. Corrige lo que no cuadre antes de seguir.
              </p>
            </div>
            {dossier && dossier.key === dossierKey(draft.name, draft.city) ? (
              <article className="rounded-3xl bg-paper-2 p-4">
                <p className="text-xs font-medium tracking-widest text-forest uppercase">
                  {dossier.found ? "Encontrado" : "Poca huella"}
                </p>
                <p className="mt-2 text-sm">{dossier.summary}</p>
                <p className="mt-2 text-sm text-navy/60">Si un control no sale en este resumen, es un valor provisional. Cámbialo.</p>
                {dossier.sources.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {dossier.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noreferrer" className="break-words text-sm text-forest underline decoration-forest/30 underline-offset-4">
                          {sourceLabel(source)}
                        </a>
                        {source.note ? <p className="text-sm text-navy/60">{source.note}</p> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-navy/60">No ha quedado ninguna página para citar.</p>
                )}
                <button type="button" className="mt-3 text-sm text-navy/70 underline decoration-navy/20 underline-offset-4" onClick={() => void runSearch(draft)}>
                  Volver a buscar
                </button>
              </article>
            ) : null}
            {dossier && dossier.key === dossierKey(draft.name, draft.city) ? <Presence dossier={dossier} /> : null}
            <Slider
              label="Valoración"
              display={draft.rating.toFixed(1)}
              min={1}
              max={5}
              step={0.1}
              value={draft.rating}
              source={cite("rating")}
              onChange={(rating) => patch({ rating })}
            />
            <Slider
              label="Número de reseñas"
              display={String(Math.round(draft.reviews))}
              min={0}
              max={5000}
              step={1}
              value={draft.reviews}
              source={cite("reviews")}
              onChange={(reviews) => patch({ reviews })}
            />
            <Slider
              label="Reseñas respondidas"
              display={`${Math.round(draft.replyRate)}%`}
              min={0}
              max={100}
              step={5}
              value={draft.replyRate}
              source={cite("replyRate")}
              onChange={(replyRate) => patch({ replyRate })}
              hint="De cada 100 reseñas, a cuántas habéis contestado."
            />
            <Slider
              label="Fotos en la ficha"
              display={String(Math.round(draft.photos))}
              min={0}
              max={30}
              step={1}
              value={draft.photos}
              source={cite("photos")}
              onChange={(photos) => patch({ photos })}
            />
            <div className="grid gap-2">
              <Toggle on={draft.hoursComplete} label="El horario está completo, sábado incluido" source={cite("hoursComplete")} onClick={() => patch({ hoursComplete: !draft.hoursComplete })} />
              <Toggle on={draft.servicesListed} label="Los servicios tienen nombre claro" source={cite("servicesListed")} onClick={() => patch({ servicesListed: !draft.servicesListed })} />
            </div>
          </section>
        ) : null}

        {step === 2 ? (
          <section className="mt-8 space-y-6">
            <div>
              <h1 className="font-display text-4xl">Web, WhatsApp y redes</h1>
              <p className="mt-3 text-navy/70">Lo que ve alguien con el móvil en la calle, no lo que hay en un escritorio.</p>
            </div>
            <div className="grid gap-2">
              <Toggle on={draft.hasWebsite} label="Hay página web" source={cite("website")} onClick={() => patch({ hasWebsite: !draft.hasWebsite })} />
              <Toggle on={draft.https} label="La web abre con candado (https)" source={cite("https")} onClick={() => patch({ https: !draft.https })} />
              <Toggle on={draft.hasWhatsapp} label="WhatsApp visible sin hacer scroll" source={cite("hasWhatsapp")} onClick={() => patch({ hasWhatsapp: !draft.hasWhatsapp })} />
              <Toggle on={draft.hasBooking} label="Se puede reservar o pedir hora con claridad" source={cite("hasBooking")} onClick={() => patch({ hasBooking: !draft.hasBooking })} />
              <Toggle on={draft.socialActive} label="Hay al menos una red en uso" source={cite("socialActive")} onClick={() => patch({ socialActive: !draft.socialActive })} />
            </div>
            {draft.hasWebsite ? (
              <Slider
                label="Segundos en cargar en el móvil"
                display={draft.mobileSeconds.toFixed(1)}
                min={1.5}
                max={9}
                step={0.1}
                value={draft.mobileSeconds}
                onChange={(mobileSeconds) => patch({ mobileSeconds })}
                hint="Si no lo has medido, 4 o 5 segundos es una estimación honesta para muchas webs antiguas."
              />
            ) : null}
            {draft.socialActive ? (
              <Slider
                label="Días desde la última publicación"
                display={String(Math.round(draft.daysSincePost))}
                min={0}
                max={60}
                step={1}
                value={draft.daysSincePost}
                source={cite("daysSincePost")}
                onChange={(daysSincePost) => patch({ daysSincePost })}
              />
            ) : null}
          </section>
        ) : null}

        {step === 3 ? (
          <section className="mt-8 space-y-6">
            <div>
              <h1 className="font-display text-4xl">Los de al lado</h1>
              <p className="mt-3 text-navy/70">
                Piensa en negocios parecidos de {draft.city || "tu zona"} con más reseñas, más fotos o mejor respuesta.
              </p>
            </div>
            <Slider
              label="Competidores que se ven más fuertes"
              display={String(Math.round(draft.competitorsStrong))}
              min={0}
              max={5}
              step={1}
              value={draft.competitorsStrong}
              source={cite("competitorsStrong")}
              onChange={(competitorsStrong) => patch({ competitorsStrong })}
              hint="Cero si no los has mirado todavía. El plan incluye hacerlo con calma."
            />
            <p className="rounded-2xl bg-paper-2 p-4 text-sm text-navy/75">
              Al continuar usamos lo que has confirmado, incluida la búsqueda, y dejamos tres acciones, un plan de 90 días y
              una bandeja para no perder mensajes.
            </p>
          </section>
        ) : null}

        {step === 4 ? (
          <section className="mt-16">
            <p className="text-xs font-medium tracking-widest text-forest uppercase">Ordenando</p>
            <h1 className="mt-3 font-display text-4xl">Estamos cruzando lo que has confirmado.</h1>
            <ul className="mt-8 space-y-3 text-navy/80">
              {["Ficha, fotos y horario", "Reseñas y si se responde", "Web, WhatsApp y silencio en redes", "Tres acciones, no veinte"].map((line) => (
                <li key={line} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-lime" />
                  {line}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {searching ? <p className="mt-4 text-sm text-navy/70">Buscando la ficha, las reseñas de Google y las redes. Puede tardar un minuto.</p> : null}
        {error ? (
          <div className="mt-4">
            <p className="text-sm text-clay">{error}</p>
            {step === 0 ? (
              <button
                type="button"
                className="mt-2 text-sm text-forest underline decoration-forest/30 underline-offset-4"
                onClick={() => {
                  setError("");
                  setStep(1);
                }}
              >
                Seguir y rellenar a mano
              </button>
            ) : null}
          </div>
        ) : null}
      </main>

      {step < 4 ? (
        <div className="safe-bottom fixed inset-x-0 bottom-0 border-t border-paper-2 bg-paper/95 px-5 py-3 backdrop-blur">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <button
              type="button"
              className="min-h-12 px-3 text-sm text-navy/70 disabled:opacity-30"
              disabled={step === 0 || searching}
              onClick={() => {
                setError("");
                setStep((s) => Math.max(0, s - 1));
              }}
            >
              Atrás
            </button>
            <button
              type="button"
              onClick={next}
              disabled={searching}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-5 font-medium text-navy disabled:opacity-60"
            >
              {searching
                ? "Buscando en internet…"
                : step === 0
                  ? dossier?.key === dossierKey(draft.name, draft.city)
                    ? "Seguir"
                    : "Buscar en internet"
                  : step === 3
                    ? "Ver el informe"
                    : "Seguir"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Slider({
  label,
  display,
  hint,
  min,
  max,
  step,
  value,
  source,
  onChange,
}: {
  label: string;
  display: string;
  hint?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  source?: { url: string; label: string };
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium">{label}</span>
        <span className="font-display text-3xl tabular-nums">{display}</span>
      </span>
      <input
        className="mt-2 w-full"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      {hint ? <span className="mt-1 block text-sm text-navy/60">{hint}</span> : null}
      {source ? (
        <a href={source.url} target="_blank" rel="noreferrer" className="mt-1 block break-words text-sm text-forest underline decoration-forest/30 underline-offset-4">
          Fuente: {source.label}
        </a>
      ) : null}
    </label>
  );
}

function Toggle({
  on,
  label,
  source,
  onClick,
}: {
  on: boolean;
  label: string;
  source?: { url: string; label: string };
  onClick: () => void;
}) {
  return (
    <div>
      <button
        type="button"
        aria-pressed={on}
        onClick={onClick}
        className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl px-4 text-left ${on ? "bg-forest text-paper" : "bg-paper-2 text-navy"}`}
      >
        <span>{label}</span>
        <span className="text-sm font-medium">{on ? "Sí" : "No"}</span>
      </button>
      {source ? (
        <a href={source.url} target="_blank" rel="noreferrer" className="mt-1 block break-words px-1 text-sm text-forest underline decoration-forest/30 underline-offset-4">
          Fuente: {source.label}
        </a>
      ) : null}
    </div>
  );
}
