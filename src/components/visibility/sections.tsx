import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Check, Plus, Trash2 } from "lucide-react";
import { CopyButton, ScoreRing, openWhatsApp } from "@/components/visibility/bits";
import { ResearchButton } from "@/components/visibility/research";
import { Presence } from "@/components/visibility/presence";
import { Publicaciones } from "@/components/visibility/publish";
import { refineReport } from "@/lib/visibility/refine.functions";
import {
  AREAS,
  LEAD_CHANNELS,
  LEAD_STATUS,
  NEXT_MODULES,
  PLANS,
  areaById,
  diagnose,
  dossierKey,
  effectiveProfile,
  hoursSince,
  isStale,
  leadReply,
  channelTarget,
  leadStats,
  narrativeKey,
  reviewRequest,
  replyDraft,
  sectorLabel,
  sourceLabel,
  sizeLine,
  zoneBenchmark,
  type Horizon,
  type LeadChannel,
  type Profile,
  type GoogleReview,
  type TaskLevel,
} from "@/lib/visibility/model";
import { useVis } from "@/lib/visibility/store";

function useReport() {
  const profile = useVis((s) => s.profile);
  const extraReviews = useVis((s) => s.extraReviews);
  return useMemo(() => {
    if (!profile) return null;
    return diagnose(effectiveProfile(profile, extraReviews));
  }, [profile, extraReviews]);
}

export function Hoy({ onOpenLead }: { onOpenLead: (id: string) => void }) {
  const profile = useVis((s) => s.profile)!;
  const tasks = useVis((s) => s.tasks);
  const leads = useVis((s) => s.leads);
  const checkins = useVis((s) => s.checkins);
  const addCheckin = useVis((s) => s.addCheckin);
  const report = useReport()!;
  const stats = leadStats(leads);
  const waiting = leads
    .filter(isStale)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  const oldest = waiting[0];
  const next = tasks.find((task) => !task.done) ?? null;
  const [note, setNote] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-5">
        <ScoreRing score={report.total} large />
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-widest text-forest uppercase">{report.band.label}</p>
          <h2 className="mt-2 font-display text-4xl">
            {profile.name}, {profile.city}
          </h2>
          <p className="mt-2 text-navy/70">{report.band.line}</p>
        </div>
      </div>

      {oldest ? (
        <div className="rounded-2xl bg-clay-soft px-4 py-3 text-sm text-clay">
          <p>
            {stats.stale === 1
              ? "Hay un contacto nuevo con más de 24 horas sin pasar a atendido."
              : `Hay ${stats.stale} contactos nuevos con más de 24 horas sin pasar a atendidos.`}
          </p>
          <button
            type="button"
            onClick={() => onOpenLead(oldest.id)}
            className="mt-2 inline-flex min-h-11 items-center font-medium underline decoration-clay/40 underline-offset-4"
          >
            Abrir a {oldest.name}
          </button>
        </div>
      ) : null}

      <section>
        <h3 className="font-display text-2xl">Hoy, solo esto</h3>
        {next ? (
          <article className="mt-3 rounded-3xl bg-navy p-5 text-paper">
            <p className="text-xs tracking-widest text-lime uppercase">{next.weekLabel}</p>
            <p className="mt-2 font-display text-3xl">{next.title}</p>
            <p className="mt-3 text-paper/75">{next.why}</p>
            <p className="mt-4 text-sm text-paper/80">Primero: {next.steps[0]}</p>
          </article>
        ) : (
          <p className="mt-3 rounded-3xl bg-forest px-5 py-4 text-paper">El plan de 90 días está cerrado. Toca medirlo, no añadir tareas.</p>
        )}
      </section>

      <section>
        <h3 className="font-display text-2xl">Las tres prioridades</h3>
        <ol className="mt-3 grid gap-3 md:grid-cols-3">
          {report.priorities.map((item, index) => (
            <li key={item.area} className="rounded-3xl p-5 shadow-card">
              <p className="font-display text-3xl text-forest">{index + 1}</p>
              <p className="mt-2 font-medium">{item.title}</p>
              <p className="mt-2 text-sm text-navy/70">{item.today}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-3xl bg-paper-2 p-5">
        <h3 className="font-display text-2xl">Nota de la semana</h3>
        <p className="mt-2 text-sm text-navy/70">
          Una frase basta: cuántas llamadas, si respondisteis, si salió una reseña. El panel deja de ser una foto fija.
        </p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          className="mt-4 w-full rounded-2xl bg-paper px-4 py-3"
          placeholder="Esta semana entraron cuatro WhatsApp y devolvimos la llamada del martes."
        />
        <button
          type="button"
          className="mt-3 min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper"
          onClick={() => {
            addCheckin(note);
            setNote("");
          }}
        >
          Guardar nota
        </button>
        <ul className="mt-4 space-y-3">
          {checkins.map((item) => (
            <li key={item.id} className="text-sm">
              <span className="text-navy/50">{new Date(item.at).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}</span>
              <p>{item.note}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const LEVELS: { id: TaskLevel; label: string }[] = [
  { id: "tu", label: "Hazlo tú" },
  { id: "ayuda", label: "Con ayuda" },
  { id: "confia", label: "Lo hace Confía360" },
];

const HORIZON: { id: Horizon; label: string }[] = [
  { id: "30", label: "30 días" },
  { id: "60", label: "60 días" },
  { id: "90", label: "90 días" },
];

export function Plan() {
  const profile = useVis((s) => s.profile)!;
  const tasks = useVis((s) => s.tasks);
  const toggleTask = useVis((s) => s.toggleTask);
  const [horizon, setHorizon] = useState<Horizon | "all">("all");
  const [open, setOpen] = useState<string | null>(tasks.find((t) => !t.done)?.id ?? null);
  const [level, setLevel] = useState<TaskLevel>("tu");
  const visible = tasks.filter((task) => horizon === "all" || task.horizon === horizon);
  const done = tasks.filter((task) => task.done).length;

  return (
    <div>
      <h2 className="font-display text-4xl">Plan de 90 días</h2>
      <p className="mt-2 max-w-2xl text-navy/70">{sizeLine(profile.size)}</p>
      <p className="mt-2 text-sm tabular-nums text-navy/60">
        {done} de {tasks.length} hechas
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Filter on={horizon === "all"} onClick={() => setHorizon("all")} label="Todo" />
        {HORIZON.map((item) => (
          <Filter key={item.id} on={horizon === item.id} onClick={() => setHorizon(item.id)} label={item.label} />
        ))}
      </div>
      <ul className="mt-5 space-y-3">
        {visible.map((task) => {
          const expanded = open === task.id;
          return (
            <li key={task.id} className="rounded-3xl shadow-card">
              <div className="flex items-start gap-3 p-4">
                <button
                  type="button"
                  aria-pressed={task.done}
                  onClick={() => toggleTask(task.id)}
                  className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${task.done ? "bg-forest text-paper" : "bg-paper-2 text-transparent"}`}
                >
                  <Check className="h-4 w-4" />
                  <span className="sr-only">{task.done ? "Marcar pendiente" : "Marcar hecha"}</span>
                </button>
                <button type="button" className="min-h-11 flex-1 text-left" onClick={() => setOpen(expanded ? null : task.id)}>
                  <span className="text-xs tracking-widest text-navy/45 uppercase">
                    {task.weekLabel} · {areaById(task.area).label}
                  </span>
                  <span className={`mt-1 block font-medium ${task.done ? "text-navy/45 line-through" : ""}`}>{task.title}</span>
                </button>
              </div>
              {expanded ? (
                <div className="border-t border-paper-2 px-4 py-4">
                  <p className="text-sm text-navy/75">{task.why}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {LEVELS.map((item) => (
                      <Filter key={item.id} on={level === item.id} onClick={() => setLevel(item.id)} label={item.label} />
                    ))}
                  </div>
                  {level === "tu" ? (
                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
                      {task.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  ) : null}
                  {level === "ayuda" ? <p className="mt-4 text-sm">{task.help}</p> : null}
                  {level === "confia" ? <p className="mt-4 text-sm">{task.service}</p> : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function instagramOf(dossier: { socials?: { network: string; url: string }[] } | null) {
  return dossier?.socials?.find((item) => /instagram/i.test(item.network) || item.url.includes("instagram.com"))?.url ?? null;
}

function ListingAssist({
  profile,
  reviewsUrl,
  instagram,
  reviews,
}: {
  profile: Profile;
  reviewsUrl: string;
  instagram: string | null;
  reviews: GoogleReview[];
}) {
  const [edits, setEdits] = useState<Record<string, string>>({});
  const google = reviewsUrl.trim() || "https://business.google.com/";
  const draft = [
    `${profile.name}, en ${profile.city}.`,
    profile.servicesListed
      ? "Los servicios están nombrados como los pediría un cliente."
      : "Falta nombrar los servicios como los pediría un cliente.",
    profile.hoursComplete ? "El horario está cerrado, sábado incluido." : "Falta cerrar el horario, sábado incluido.",
    profile.photos < 10 ? `Hay ${profile.photos} fotos. Conviene llegar a 10, reales y recientes.` : "Las fotos cubren el mínimo.",
    profile.hasWhatsapp ? "El contacto directo es WhatsApp." : "Conviene dejar el WhatsApp visible en la ficha.",
  ].join(" ");

  return (
    <section className="rounded-3xl shadow-card p-5">
      <h3 className="font-display text-2xl">Google Business e Instagram</h3>
      <p className="mt-2 text-sm text-navy/70">
        Semiautomático: preparamos el texto y abrimos la ficha o el perfil. No se publica solo. El automático pediría conectar la cuenta de Google y la de Instagram, y no están conectadas.
      </p>
      <p className="mt-4 text-sm">{draft}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={draft} label="Copiar texto de la ficha" />
        <a href="https://business.google.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-medium text-paper">
          Crear o mejorar la ficha
        </a>
        {reviewsUrl ? (
          <a href={google} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium">
            Ver la ficha pública
          </a>
        ) : null}
        {instagram ? (
          <a href={instagram} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium">
            Abrir Instagram
          </a>
        ) : (
          <p className="self-center text-sm text-navy/55">No hay un perfil de Instagram enlazado.</p>
        )}
      </div>
      {reviews.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {reviews.map((review) => {
            const key = `${review.author}-${review.text.slice(0, 24)}`;
            const reply = edits[key] ?? replyDraft(review.stars, review.author, profile);
            return (
              <li key={key} className="rounded-2xl bg-paper-2 p-4">
                <p className="text-sm font-medium">
                  {review.author}
                  {review.stars ? <span className="text-navy/50"> · {review.stars} de 5</span> : null}
                </p>
                <p className="mt-2 text-sm text-navy/75">{review.text}</p>
                <label className="mt-3 block text-sm">
                  Respuesta, para pegar en Google
                  <textarea
                    value={reply}
                    onChange={(e) => setEdits((current) => ({ ...current, [key]: e.target.value }))}
                    rows={3}
                    className="mt-2 w-full rounded-2xl bg-paper px-3 py-2"
                  />
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <CopyButton text={reply} />
                  <a href={review.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-paper px-4 text-sm font-medium">
                    Abrir la reseña
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}

export function Reputacion({ embedded = false }: { embedded?: boolean }) {
  const profile = useVis((s) => s.profile)!;
  const reviews = useVis((s) => s.reviews);
  const reviewLink = useVis((s) => s.reviewLink);
  const setReviewLink = useVis((s) => s.setReviewLink);
  const setReply = useVis((s) => s.setReply);
  const markReplied = useVis((s) => s.markReplied);
  const addReviewLogged = useVis((s) => s.addReviewLogged);
  const extraReviews = useVis((s) => s.extraReviews);
  const dossier = useVis((s) => s.dossier);
  const report = useReport()!;
  const message = reviewRequest(profile, reviewLink);
  const pending = reviews.filter((r) => !r.replied);
  const matched = dossier && dossier.key === dossierKey(profile.name, profile.city) ? dossier : null;
  const instagram = instagramOf(matched);

  return (
    <div className="space-y-6">
      <div>
        {embedded ? null : <h2 className="font-display text-4xl">Circuito de reputación</h2>}
        <p className={`max-w-2xl text-navy/70 ${embedded ? "" : "mt-2"}`}>
          No se compran reseñas ni se regala nada a cambio. Se pide en el momento justo, se responde y se aprende de la que duele.
        </p>
      </div>
      <ol className="grid gap-3 sm:grid-cols-4">
        {["Detectar el buen momento", "Pedir con respeto", "Responder en 48 h", "Anotar el fallo real"].map((step, index) => (
          <li key={step} className="rounded-2xl bg-paper-2 p-4">
            <span className="font-display text-2xl text-forest">{index + 1}</span>
            <p className="mt-2 text-sm font-medium">{step}</p>
          </li>
        ))}
      </ol>

      <section className="rounded-3xl shadow-card p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm text-navy/60">Valoración que has confirmado</p>
            <p className="font-display text-4xl tabular-nums">
              {profile.rating.toFixed(1)} <span className="text-lg text-navy/50">· {profile.reviews + extraReviews} reseñas</span>
            </p>
          </div>
          <p className="text-sm text-forest">Respuesta {profile.replyRate}%</p>
        </div>
        <p className="mt-3 text-sm text-navy/70">{report.findings.find((f) => f.area === "reputacion")?.detail}</p>
        <button type="button" className="mt-4 min-h-11 rounded-full bg-forest px-4 text-sm font-medium text-paper" onClick={addReviewLogged}>
          He conseguido una reseña nueva
        </button>
        {extraReviews > 0 ? (
          <p className="mt-2 text-sm text-navy/60">Has registrado {extraReviews} desde que abriste el panel. La puntuación ya las cuenta.</p>
        ) : null}
      </section>

      {matched ? <Presence dossier={matched} /> : null}

      <ListingAssist
        profile={profile}
        reviewsUrl={reviewLink.trim() || matched?.reviewsUrl || ""}
        instagram={instagram}
        reviews={matched?.googleReviews ?? []}
      />

      <section className="rounded-3xl bg-navy p-5 text-paper">
        <h3 className="font-display text-2xl">Mensaje para pedirla</h3>
        <label className="mt-4 block text-sm text-paper/70">
          Enlace de tu ficha, si lo tienes
          <input
            value={reviewLink}
            onChange={(e) => setReviewLink(e.target.value)}
            placeholder="https://"
            className="mt-2 min-h-12 w-full rounded-2xl bg-navy-soft px-4 text-paper"
          />
        </label>
        <p className="mt-4 whitespace-pre-wrap text-sm text-paper/85">{message}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyButton text={message} label="Copiar mensaje" />
          <button type="button" className="min-h-11 rounded-full bg-lime px-4 text-sm font-medium text-navy" onClick={() => openWhatsApp(message)}>
            Abrir en WhatsApp
          </button>
        </div>
      </section>

      <section>
        <h3 className="font-display text-2xl">Ensayo de respuestas</h3>
        <p className="mt-2 text-sm text-navy/60">
          Estos textos son de práctica, no tus reseñas reales. {pending.length === 0 ? "No queda ninguna sin responder." : `Quedan ${pending.length} sin marcar.`}
        </p>
        <ul className="mt-4 space-y-4">
          {reviews.map((review) => (
            <li key={review.id} className={`rounded-3xl p-5 ${review.stars <= 3 ? "bg-clay-soft" : "shadow-card"}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">
                  {review.author} · <span className="tabular-nums">{review.stars}</span> estrellas
                </p>
                <p className="text-sm text-navy/50">hace {review.daysAgo} días</p>
              </div>
              <p className="mt-2 text-sm">{review.text}</p>
              {review.stars <= 3 ? (
                <p className="mt-3 text-sm text-clay">
                  Protocolo: lee entero, agradece, no discutas, pasa el detalle a privado y anota si el fallo es real.
                </p>
              ) : null}
              <label className="mt-4 block text-sm">
                Respuesta, editable antes de publicar
                <textarea
                  value={review.suggestedReply}
                  onChange={(e) => setReply(review.id, e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-2xl bg-paper px-3 py-2"
                />
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton text={review.suggestedReply} />
                <a
                  href={reviewLink.trim() || matched?.reviewsUrl || "https://business.google.com/"}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium"
                >
                  Abrir Google
                </a>
                {instagram ? (
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center rounded-full bg-paper-2 px-4 text-sm font-medium"
                  >
                    Abrir Instagram
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => markReplied(review.id)}
                  className={`min-h-11 rounded-full px-4 text-sm font-medium ${review.replied ? "bg-forest text-paper" : "bg-paper-2"}`}
                >
                  {review.replied ? "Marcada como respondida" : "Marcar respondida"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Bandeja({ focusId, embedded = false }: { focusId?: string | null; embedded?: boolean }) {
  const profile = useVis((s) => s.profile)!;
  const leads = useVis((s) => s.leads);
  const dossier = useVis((s) => s.dossier);
  const setLeadStatus = useVis((s) => s.setLeadStatus);
  const addLead = useVis((s) => s.addLead);
  const removeLead = useVis((s) => s.removeLead);
  const setLeadReply = useVis((s) => s.setLeadReply);
  const setLeadContact = useVis((s) => s.setLeadContact);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [contact, setContact] = useState("");
  const [channel, setChannel] = useState<LeadChannel>("whatsapp");
  const stats = leadStats(leads);
  const ordered = [...leads].sort((a, b) => Number(isStale(b)) - Number(isStale(a)));
  const matched = dossier && dossier.key === dossierKey(profile.name, profile.city) ? dossier : null;
  const links = {
    instagram: instagramOf(matched),
    website: matched?.evidence?.find((item) => item.field === "website" || item.field === "https")?.url ?? null,
  };

  useEffect(() => {
    if (!focusId) return;
    document.getElementById(`lead-${focusId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focusId]);

  return (
    <div className="space-y-6">
      <div>
        {embedded ? null : <h2 className="font-display text-4xl">Bandeja</h2>}
        <p className={`max-w-2xl text-navy/70 ${embedded ? "" : "mt-2"}`}>
          Quien escribe para pedir hora, precio o sitio. La respuesta se puede cambiar y abrir en el canal por el que llegó.
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Recibidos", stats.received],
          ["Atendidos", stats.attended],
          ["Con presupuesto o cita", stats.quoted],
          ["Sin respuesta +24 h", stats.stale],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-2xl bg-paper-2 p-4">
            <dt className="text-sm text-navy/60">{label}</dt>
            <dd className="font-display text-4xl tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <form
        className="grid gap-3 rounded-3xl shadow-card p-4 md:grid-cols-[1fr_1fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          addLead({ name, channel, note, contact });
          setName("");
          setNote("");
          setContact("");
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre"
          className="min-h-12 rounded-2xl bg-paper-2 px-4"
          aria-label="Nombre del contacto"
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Qué ha pedido"
          className="min-h-12 rounded-2xl bg-paper-2 px-4"
          aria-label="Nota"
        />
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Teléfono, usuario o enlace"
          className="min-h-12 rounded-2xl bg-paper-2 px-4 md:col-span-2"
          aria-label="Teléfono, usuario o enlace"
        />
        <div className="flex flex-wrap gap-2 md:col-span-3">
          {LEAD_CHANNELS.map((item) => (
            <Filter key={item.id} on={channel === item.id} onClick={() => setChannel(item.id)} label={item.label} />
          ))}
          <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-4 text-sm font-medium text-paper">
            <Plus className="h-4 w-4" />
            Añadir
          </button>
        </div>
      </form>

      <ul className="space-y-3">
        {ordered.map((lead) => {
          const stale = isStale(lead);
          const channel = LEAD_CHANNELS.find((c) => c.id === lead.channel)?.label;
          return (
            <li key={lead.id} id={`lead-${lead.id}`} className={`rounded-3xl p-4 ${stale ? "bg-clay-soft" : "shadow-card"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{lead.name}</p>
                  <p className="text-sm text-navy/60">
                    {channel} · {hoursSince(lead.createdAt) < 1 ? "ahora" : `hace ${Math.round(hoursSince(lead.createdAt))} h`}
                  </p>
                </div>
                <button type="button" aria-label={`Quitar a ${lead.name}`} onClick={() => removeLead(lead.id)} className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-2">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-sm">{lead.note}</p>
              <label className="mt-3 block text-sm">
                Teléfono, usuario o enlace de ese canal
                <input
                  value={lead.contact ?? ""}
                  onChange={(e) => setLeadContact(lead.id, e.target.value)}
                  placeholder="600000000, @usuario o https://"
                  className="mt-2 min-h-12 w-full rounded-2xl bg-paper px-3"
                />
              </label>
              <label className="mt-3 block text-sm">
                Respuesta sugerida
                <textarea
                  value={lead.reply ?? leadReply(profile, lead)}
                  onChange={(e) => setLeadReply(lead.id, e.target.value)}
                  rows={3}
                  className="mt-2 w-full rounded-2xl bg-paper px-3 py-2"
                />
              </label>
              {stale ? <p className="mt-2 text-sm text-clay">Lleva más de un día como nuevo. Conviene responder antes de pedir más contactos.</p> : null}
              <div className="mt-3 flex flex-wrap gap-2">
                <CopyButton text={lead.reply ?? leadReply(profile, lead)} label="Copiar respuesta" />
                {(() => {
                  const reply = lead.reply ?? leadReply(profile, lead);
                  const target = channelTarget({ channel: lead.channel, contact: lead.contact ?? "", reply }, links);
                  return target ? (
                    <a href={target.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-navy px-4 text-sm font-medium text-paper">
                      {target.label}
                    </a>
                  ) : (
                    <p className="self-center text-sm text-navy/55">Escribe el teléfono o el enlace para abrir el canal.</p>
                  );
                })()}
                {LEAD_STATUS.map((status) => (
                  <button
                    key={status.id}
                    type="button"
                    onClick={() => setLeadStatus(lead.id, status.id)}
                    className={`min-h-10 rounded-full px-3 text-sm ${lead.status === status.id ? "bg-forest text-paper" : "bg-paper-2"}`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Responder({ focusId }: { focusId?: string | null }) {
  const leads = useVis((s) => s.leads);
  const reviews = useVis((s) => s.reviews);
  const [tab, setTab] = useState<"contactos" | "resenas">(focusId ? "contactos" : "contactos");
  const waiting = leads.filter(isStale).length;
  const pending = reviews.filter((review) => !review.replied).length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-4xl">Qué hay que contestar</h2>
        <p className="mt-2 max-w-2xl text-navy/70">
          Dos cosas distintas. Un contacto es privado: pide hora, precio o sitio. Una reseña es pública: la lee quien todavía no te conoce. Lo escrito bajo una publicación se contesta en su ficha, en Contenido.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => setTab("contactos")} className={`rounded-3xl p-4 text-left ${tab === "contactos" ? "bg-navy text-paper" : "bg-paper-2"}`}>
          <p className="font-medium">Contactos</p>
          <p className={`mt-1 text-sm ${tab === "contactos" ? "text-paper/75" : "text-navy/60"}`}>WhatsApp, llamada, Instagram o reserva.</p>
          <p className="mt-3 font-display text-3xl tabular-nums">{waiting}</p>
          <p className={`text-sm ${tab === "contactos" ? "text-paper/75" : "text-navy/60"}`}>sin atender más de un día</p>
        </button>
        <button type="button" onClick={() => setTab("resenas")} className={`rounded-3xl p-4 text-left ${tab === "resenas" ? "bg-navy text-paper" : "bg-paper-2"}`}>
          <p className="font-medium">Reseñas</p>
          <p className={`mt-1 text-sm ${tab === "resenas" ? "text-paper/75" : "text-navy/60"}`}>Opiniones públicas en Google.</p>
          <p className="mt-3 font-display text-3xl tabular-nums">{pending}</p>
          <p className={`text-sm ${tab === "resenas" ? "text-paper/75" : "text-navy/60"}`}>sin respuesta</p>
        </button>
      </div>
      {tab === "contactos" ? <Bandeja focusId={focusId} embedded /> : <Reputacion embedded />}
    </div>
  );
}

export function Contenido() {
  return <Publicaciones />;
}

export function Resultados() {
  const profile = useVis((s) => s.profile)!;
  const extra = useVis((s) => s.extraReviews);
  const tasks = useVis((s) => s.tasks);
  const leads = useVis((s) => s.leads);
  const report = useReport()!;
  const stats = leadStats(leads);
  const done = tasks.filter((t) => t.done).length;
  const bench = zoneBenchmark(effectiveProfile(profile, extra));
  const max = Math.max(bench.yours, bench.zone, 1);
  const [chartOn, setChartOn] = useState(false);
  useEffect(() => setChartOn(true), []);

  const data = AREAS.map((area) => ({ name: area.short, puntos: report.scores[area.id] }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-4xl">¿Están llegando oportunidades?</h2>
        <p className="mt-2 max-w-2xl text-navy/70">
          Lo que ves sale de lo que has confirmado y de lo que apuntas aquí. La zona es una estimación, no un rastreo.
        </p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Presencia" value={String(report.total)} hint={report.band.label} />
        <Stat label="Reseñas contadas" value={String(bench.yours)} hint={extra ? `${extra} registradas en el panel` : "Aún no has sumado ninguna aquí"} />
        <Stat
          label="Contactos atendidos"
          value={`${stats.attended}/${stats.received}`}
          hint={stats.stale === 0 ? "Ninguno supera las 24 h" : stats.stale === 1 ? "1 lleva más de un día" : `${stats.stale} llevan más de un día`}
        />
      </div>

      <section className="rounded-3xl p-4 shadow-card">
        <h3 className="px-2 font-display text-2xl">Las siete áreas</h3>
        <div className="mt-2 h-72">
          {chartOn ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ left: 4, right: 12, top: 8, bottom: 8 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis type="category" dataKey="name" width={68} axisLine={false} tickLine={false} tick={{ fill: "var(--color-navy)", fontSize: 13 }} />
                <Tooltip
                  cursor={{ fill: "var(--color-paper-2)" }}
                  contentStyle={{ background: "var(--color-paper)", border: "none", borderRadius: 12, color: "var(--color-navy)" }}
                />
                <Bar dataKey="puntos" fill="var(--color-forest)" radius={[0, 8, 8, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-2xl bg-paper-2" />
          )}
        </div>
      </section>

      <section className="rounded-3xl bg-paper-2 p-5">
        <h3 className="font-display text-2xl">Reseñas frente a la zona</h3>
        <Meter label={profile.name} value={bench.yours} max={max} />
        <Meter label="Referencia de la zona" value={bench.zone} max={max} muted />
        <p className="mt-3 text-sm text-navy/65">
          La referencia suma margen según los {profile.competitorsStrong} competidores que marcaste como más fuertes. Si el número no te representa, vuelve al diagnóstico y cámbialo.
        </p>
      </section>

      <p className="text-sm text-navy/70">
        Llevas {done} de {tasks.length} tareas del plan. Completarlas no garantiza una cifra de ventas. Sí suele hacer que más gente entienda el negocio antes de escribir.
      </p>
    </div>
  );
}

export function Informe({ onGo }: { onGo: (section: SectionId) => void }) {
  const profile = useVis((s) => s.profile)!;
  const narrative = useVis((s) => s.narrative);
  const setNarrative = useVis((s) => s.setNarrative);
  const report = useReport()!;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const key = narrativeKey(profile, report.total);
  const cached = narrative?.key === key ? narrative.text : "";

  async function ask() {
    setBusy(true);
    setError("");
    try {
      const res = await refineReport({
        data: {
          name: profile.name,
          city: profile.city,
          sector: sectorLabel(profile.sector),
          score: report.total,
          findings: report.findings.map((f) => ({ area: areaById(f.area).label, score: f.score, headline: f.headline })),
        },
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setNarrative({ key, text: res.text });
    } catch {
      setError("No se ha podido pedir la lectura.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-5">
        <ScoreRing score={report.total} large />
        <div>
          <p className="text-xs tracking-widest text-forest uppercase">{report.band.label}</p>
          <h2 className="font-display text-4xl">Informe de {profile.name}</h2>
          <p className="mt-2 max-w-xl text-navy/70">{report.band.line}</p>
        </div>
      </div>

      <ul className="space-y-3">
        {report.findings.map((finding) => (
          <li key={finding.area} className="grid gap-3 rounded-3xl p-5 shadow-card sm:grid-cols-[7rem_1fr]">
            <div>
              <p className="font-display text-4xl tabular-nums text-forest">{finding.score}</p>
              <p className="text-sm text-navy/55">{areaById(finding.area).label}</p>
            </div>
            <div>
              <p className="font-medium">{finding.headline}</p>
              <p className="mt-2 text-sm text-navy/75">{finding.detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <section>
        <h3 className="font-display text-2xl">Tres acciones, en este orden</h3>
        <ol className="mt-3 space-y-3">
          {report.priorities.map((item, index) => (
            <li key={item.area} className="rounded-3xl bg-navy p-5 text-paper">
              <p className="text-xs tracking-widest text-lime uppercase">Prioridad {index + 1}</p>
              <p className="mt-2 font-display text-2xl">{item.title}</p>
              <p className="mt-2 text-sm text-paper/75">{item.why}</p>
              <p className="mt-3 text-sm">Hoy: {item.today}</p>
              <p className="mt-2 text-sm text-paper/70">En 30 días: {item.expect}</p>
            </li>
          ))}
        </ol>
        <button type="button" className="mt-4 text-sm text-forest underline decoration-forest/30 underline-offset-4" onClick={() => onGo("plan")}>
          Verlo en el plan de 90 días
        </button>
      </section>

      <section className="rounded-3xl bg-paper-2 p-5">
        <h3 className="font-display text-2xl">Lectura con Grok</h3>
        <p className="mt-2 text-sm text-navy/70">
          Opcional. Redacta los mismos datos en tres párrafos. No inventa métricas y no se pide sola: solo si pulsas.
        </p>
        {cached ? <p className="mt-4 whitespace-pre-wrap text-sm">{cached}</p> : null}
        {error ? <p className="mt-3 text-sm text-clay">{error}</p> : null}
        <button
          type="button"
          disabled={busy}
          onClick={() => void ask()}
          className="mt-4 min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper disabled:opacity-60"
        >
          {busy ? "Redactando…" : cached ? "Volver a pedirla" : "Pedir la lectura"}
        </button>
      </section>

      <p className="text-sm text-navy/55">
        Método: la búsqueda mira páginas públicas a partir del nombre. No entra en tu cuenta de Google ni en las redes.
        La puntuación usa lo que confirmas. Si un número está mal, cámbialo y se recalcula.
      </p>
      <Sources />
    </div>
  );
}

function Sources() {
  const dossier = useVis((s) => s.dossier);
  const profile = useVis((s) => s.profile);
  if (!dossier || !profile) return null;
  if (dossier.key !== dossierKey(profile.name, profile.city)) return null;
  return (
    <section className="rounded-3xl p-5 shadow-card">
      <h3 className="font-display text-2xl">Lo que salió en internet</h3>
      <p className="mt-2 text-sm text-navy/75">{dossier.summary}</p>
      <div className="mt-4">
        <Presence dossier={dossier} />
      </div>
      {dossier.sources.length > 0 ? (
        <ul className="mt-4 space-y-3">
          {dossier.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="break-words text-sm text-forest underline decoration-forest/30 underline-offset-4"
              >
                {sourceLabel(source)}
              </a>
              {source.note ? <p className="text-sm text-navy/60">{source.note}</p> : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-navy/60">No ha quedado ninguna página para citar.</p>
      )}
      <div className="mt-4">
        <ResearchButton profile={profile} />
      </div>
    </section>
  );
}

export function Precios() {
  const interests = useVis((s) => s.interests);
  const toggleInterest = useVis((s) => s.toggleInterest);
  const profile = useVis((s) => s.profile)!;
  const pitch = `Hola, soy de ${profile.name} (${profile.city}). He hecho el diagnóstico de Confía360 Visibility y quiero hablar del acompañamiento.`;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-4xl">Cómo seguir</h2>
        <p className="mt-2 max-w-2xl text-navy/70">
          El diagnóstico ya es tuyo. Estos precios son una propuesta para cuando quieras herramienta o que alguien lo haga contigo. Aquí no se cobra.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {PLANS.map((plan) => (
          <article key={plan.id} className={`rounded-3xl p-5 ${plan.featured ? "bg-forest text-paper" : "shadow-card"}`}>
            <p className={`text-xs tracking-widest uppercase ${plan.featured ? "text-lime" : "text-navy/45"}`}>
              {plan.featured ? "Por dónde empezar" : plan.who}
            </p>
            <h3 className="mt-2 font-display text-3xl">{plan.name}</h3>
            <p className="mt-2 font-display text-4xl tabular-nums">
              {plan.price}
              {plan.period ? <span className="text-lg">{plan.period}</span> : null}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className={`mt-0.5 h-4 w-4 ${plan.featured ? "text-lime" : "text-forest"}`} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <CopyButton text={pitch} label="Copiar mensaje para MundoConfía" />
        <button type="button" className="min-h-11 rounded-full bg-lime px-4 text-sm font-medium text-navy" onClick={() => openWhatsApp(pitch)}>
          Abrir WhatsApp
        </button>
      </div>

      <section>
        <h3 className="font-display text-2xl">Puerta al resto de Confía360</h3>
        <p className="mt-2 text-sm text-navy/70">Visibility detecta la necesidad. Estos módulos vienen después. Anota interés: queda guardado en este dispositivo.</p>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          {NEXT_MODULES.map((mod) => {
            const on = interests.includes(mod.id);
            return (
              <li key={mod.id} className="rounded-3xl p-5 shadow-card">
                <h4 className="font-display text-xl">{mod.title}</h4>
                <p className="mt-2 text-sm text-navy/70">{mod.text}</p>
                <button
                  type="button"
                  onClick={() => toggleInterest(mod.id)}
                  className={`mt-4 min-h-11 rounded-full px-4 text-sm font-medium ${on ? "bg-forest text-paper" : "bg-paper-2"}`}
                >
                  {on ? "Interés anotado" : "Anotar interés"}
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

export type SectionId = "hoy" | "plan" | "responder" | "contenido" | "resultados" | "informe" | "precios";

export function ResetBlock() {
  const reset = useVis((s) => s.reset);
  const navigate = useNavigate();
  const [armed, setArmed] = useState(false);
  return (
    <div className="mt-10 border-t border-paper-2 pt-6">
      {armed ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="min-h-11 rounded-full bg-clay px-4 text-sm font-medium text-paper"
            onClick={() => {
              reset();
              void navigate({ to: "/" });
            }}
          >
            Sí, borrar este diagnóstico
          </button>
          <button type="button" className="min-h-11 px-3 text-sm" onClick={() => setArmed(false)}>
            Cancelar
          </button>
        </div>
      ) : (
        <div>
          <button type="button" className="text-sm text-navy/50 underline decoration-navy/20 underline-offset-4" onClick={() => setArmed(true)}>
            Empezar de cero con otro negocio
          </button>
          <p className="mt-2 text-sm text-navy/45">Los diagnósticos guardados y los directorios del admin no se borran.</p>
        </div>
      )}
    </div>
  );
}

function Filter({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 rounded-full px-4 text-sm ${on ? "bg-navy text-paper" : "bg-paper-2 text-navy"}`}
    >
      {label}
    </button>
  );
}

function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-3xl bg-navy p-5 text-paper">
      <p className="text-sm text-paper/60">{label}</p>
      <p className="font-display text-4xl tabular-nums">{value}</p>
      <p className="mt-1 text-sm text-paper/70">{hint}</p>
    </div>
  );
}

function Meter({ label, value, max, muted = false }: { label: string; value: number; max: number; muted?: boolean }) {
  const width = Math.max(6, Math.round((value / max) * 100));
  return (
    <div className="mt-4">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="tabular-nums">{value}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-paper">
        <div className={`h-2 rounded-full ${muted ? "bg-navy/35" : "bg-forest"}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}
