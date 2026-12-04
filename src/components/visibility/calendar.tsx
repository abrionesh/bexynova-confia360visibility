import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CalendarKind } from "@/lib/visibility/model";
import { NETWORK_COLOR, NETWORKS, networkId, type NetworkId } from "@/lib/visibility/model";
import { PostPreview } from "@/components/visibility/preview";
import { useVis } from "@/lib/visibility/store";

const MONTHS = [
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
  "diciembre",
];

const KINDS: { id: CalendarKind | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "contenido", label: "Contenido" },
  { id: "resena", label: "Pedir reseña" },
  { id: "seguimiento", label: "Seguimiento" },
];

const KIND_LABEL: Record<CalendarKind, string> = {
  contenido: "Contenido",
  resena: "Pedir reseña",
  seguimiento: "Seguimiento",
};

function iso(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function cells(year: number, month: number) {
  const first = new Date(year, month, 1);
  const pad = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const days: (number | null)[] = [...Array(pad).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  while (days.length % 7) days.push(null);
  return days;
}

export function Calendario() {
  const events = useVis((s) => s.events) ?? [];
  const posts = useVis((s) => s.posts);
  const profile = useVis((s) => s.profile)!;
  const addEvent = useVis((s) => s.addEvent);
  const updateEvent = useVis((s) => s.updateEvent);
  const removeEvent = useVis((s) => s.removeEvent);
  const addVariant = useVis((s) => s.addVariant);
  const today = new Date();
  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [selected, setSelected] = useState(iso(today.getFullYear(), today.getMonth(), today.getDate()));
  const [kind, setKind] = useState<CalendarKind | "todos">("todos");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [newKind, setNewKind] = useState<CalendarKind>("contenido");

  const visible = useMemo(
    () => events.filter((event) => kind === "todos" || event.kind === kind),
    [events, kind],
  );
  const byDay = useMemo(() => {
    const map = new Map<string, typeof visible>();
    for (const event of visible) {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    }
    return map;
  }, [visible]);
  const grid = cells(cursor.year, cursor.month);
  const dayEvents = (byDay.get(selected) ?? []).slice().sort((a, b) => a.title.localeCompare(b.title, "es"));
  const todayIso = iso(today.getFullYear(), today.getMonth(), today.getDate());

  function shift(delta: number) {
    const next = new Date(cursor.year, cursor.month + delta, 1);
    setCursor({ year: next.getFullYear(), month: next.getMonth() });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-4xl">Calendario</h2>
        <p className="mt-2 max-w-2xl text-navy/70">
          Aquí se programa qué sale y cuándo. Las reseñas se contestan en Reseñas; aquí solo se apunta el día para pedirlas. El color es la red.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {KINDS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setKind(item.id)}
            className={`min-h-11 rounded-full px-4 text-sm ${kind === item.id ? "bg-navy text-paper" : "bg-paper-2"}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <section className="rounded-3xl p-3 shadow-card sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <button type="button" aria-label="Mes anterior" onClick={() => shift(-1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-2">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <h3 className="font-display text-2xl capitalize">
            {MONTHS[cursor.month]} {cursor.year}
          </h3>
          <button type="button" aria-label="Mes siguiente" onClick={() => shift(1)} className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-2">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-navy/45">
          {["L", "M", "X", "J", "V", "S", "D"].map((label) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1">
          {grid.map((day, index) => {
            if (!day) return <div key={`empty-${index}`} />;
            const date = iso(cursor.year, cursor.month, day);
            const marks = (byDay.get(date) ?? []).slice(0, 4);
            const on = date === selected;
            return (
              <button
                key={date}
                type="button"
                onClick={() => setSelected(date)}
                className={`flex min-h-14 flex-col items-center justify-center rounded-2xl text-sm ${on ? "bg-navy text-paper" : date === todayIso ? "bg-paper-2 ring-1 ring-forest" : "bg-paper-2"}`}
              >
                <span className="tabular-nums">{day}</span>
                {marks.length > 0 ? (
                  <span className="mt-1 flex gap-1">
                    {marks.map((event) => {
                      const post = posts.find((item) => item.id === event.postId);
                      const network = post ? networkId(post.channel) : null;
                      const color = network ? NETWORK_COLOR[network] : event.kind === "resena" ? "#C45C26" : event.kind === "seguimiento" ? "#1C3D36" : "#1F7A4D";
                      return <span key={event.id} className="h-1.5 w-1.5 rounded-full" style={{ background: on ? "#F4EFE6" : color }} />;
                    })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className="font-display text-2xl">
          {new Date(`${selected}T12:00:00`).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" })}
        </h3>
        {dayEvents.length === 0 ? <p className="mt-2 text-sm text-navy/60">Este día está libre en el calendario que estás viendo.</p> : null}
        <ul className="mt-3 space-y-3">
          {dayEvents.map((event) => {
            const post = posts.find((item) => item.id === event.postId) ?? null;
            const network = post ? networkId(post.channel) : null;
            const color = network ? NETWORK_COLOR[network] : "#1C3D36";
            const others = NETWORKS.filter((item) => item !== network);
            return (
              <li key={event.id} className="space-y-3">
                {post ? (
                  <div>
                    <p className="mb-2 text-xs font-medium tracking-widest uppercase" style={{ color }}>
                      Así se vería en {network}
                    </p>
                    <PostPreview post={post} name={profile.name} city={profile.city} />
                    <div className="mt-3">
                      <p className="text-sm text-navy/70">Pasar esta pieza a otra red</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {others.map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => addVariant(post.id, item, selected)}
                            className="min-h-11 rounded-full bg-paper px-3 text-sm font-medium"
                            style={{ boxShadow: `inset 0 0 0 2px ${NETWORK_COLOR[item]}` }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl bg-paper-2 p-4">
                    <p className="text-xs tracking-widest text-navy/45 uppercase">{KIND_LABEL[event.kind]}</p>
                    <p className="mt-1 font-medium">{event.title}</p>
                    {event.note ? <p className="mt-1 text-sm text-navy/65">{event.note}</p> : null}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-sm text-navy/70">
                    Mover
                    <input
                      type="date"
                      value={event.date}
                      onChange={(e) => updateEvent(event.id, { date: e.target.value })}
                      className="ml-2 min-h-11 rounded-2xl bg-paper-2 px-3"
                    />
                  </label>
                  <button type="button" className="min-h-11 px-2 text-sm text-navy/50" onClick={() => removeEvent(event.id)}>
                    Quitar
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <form
          className="mt-4 space-y-3 rounded-3xl p-4 shadow-card"
          onSubmit={(e) => {
            e.preventDefault();
            addEvent({ date: selected, title, kind: newKind, note });
            setTitle("");
            setNote("");
          }}
        >
          <p className="font-medium">Añadir a este día</p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Qué hay que hacer"
            aria-label="Qué hay que hacer"
            className="min-h-12 w-full rounded-2xl bg-paper-2 px-4"
          />
          <input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Nota, si hace falta"
            aria-label="Nota"
            className="min-h-12 w-full rounded-2xl bg-paper-2 px-4"
          />
          <div className="flex flex-wrap gap-2">
            {KINDS.filter((item) => item.id !== "todos").map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setNewKind(item.id as CalendarKind)}
                className={`min-h-11 rounded-full px-4 text-sm ${newKind === item.id ? "bg-forest text-paper" : "bg-paper-2"}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button type="submit" disabled={!title.trim()} className="min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper disabled:opacity-50">
            Añadir
          </button>
        </form>
      </section>
    </div>
  );
}
