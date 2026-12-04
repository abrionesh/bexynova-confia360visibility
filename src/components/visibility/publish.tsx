import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PostCard } from "@/components/visibility/posts";
import { PostPreview } from "@/components/visibility/preview";
import { NETWORK_COLOR, NETWORKS, networkId, publishHref, type NetworkId, type PostIdea } from "@/lib/visibility/model";
import { useVis } from "@/lib/visibility/store";

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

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

function Sheet({ post, onOpen }: { post: PostIdea; onOpen: (id: string) => void }) {
  const profile = useVis((s) => s.profile)!;
  const comments = useVis((s) => s.comments) ?? [];
  const events = useVis((s) => s.events) ?? [];
  const posts = useVis((s) => s.posts);
  const addVariant = useVis((s) => s.addVariant);
  const setCommentReply = useVis((s) => s.setCommentReply);
  const markComment = useVis((s) => s.markComment);
  const network = networkId(post.channel);
  const date = events.find((event) => event.postId === post.id)?.date ?? "";
  const mine = comments.filter((comment) => comment.postId === post.id);
  const others = NETWORKS.filter((item) => item !== network);
  const text = `${post.title}\n\n${post.copy}`;

  async function openNetwork(target: NetworkId, body: string) {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      /* the network still opens; the text stays on the ficha */
    }
    window.open(publishHref(target, body).href, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="ficha-publicacion" className="space-y-4 rounded-3xl border border-paper-2 p-3 sm:p-5">
      <p className="text-xs font-medium tracking-widest text-navy/45 uppercase">Ficha completa</p>
      {network ? <PostPreview post={post} name={profile.name} city={profile.city} /> : null}
      <PostCard post={post} />
      {network ? (
        <button type="button" onClick={() => void openNetwork(network, text)} className="min-h-11 rounded-full px-4 text-sm font-medium text-paper" style={{ background: NETWORK_COLOR[network] }}>
          {publishHref(network, text).label}
        </button>
      ) : null}
      <p className="text-sm text-navy/55">El texto se copia. Hay que pegarlo en la red: desde aquí no se publica solo.</p>
      <div>
        <p className="text-sm text-navy/70">Preparar la misma pieza en otra red</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {others.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                if (!date) return;
                const id = addVariant(post.id, item, date);
                if (id) onOpen(id);
              }}
              className="min-h-11 rounded-full bg-paper px-3 text-sm font-medium"
              style={{ boxShadow: `inset 0 0 0 2px ${NETWORK_COLOR[item]}` }}
            >
              {item}
            </button>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {posts
            .filter((item) => item.id !== post.id && item.title === post.title)
            .map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => onOpen(item.id)} className="min-h-11 rounded-full bg-paper-2 px-3 text-sm">
                  Ver la de {item.channel}
                </button>
              </li>
            ))}
        </ul>
      </div>
      <div>
        <h3 className="font-display text-2xl">Comentarios y reseñas de esta pieza</h3>
        {mine.length === 0 ? (
          <p className="mt-2 text-sm text-navy/60">Esta publicación no tiene comentarios ni reseñas apuntadas.</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {mine.map((comment) => (
              <li key={comment.id} className="rounded-2xl bg-paper-2 p-4">
                <p className="text-xs tracking-widest text-navy/45 uppercase">{comment.kind === "resena" ? "Reseña" : "Comentario"} · {comment.author}</p>
                <p className="mt-2 text-sm">{comment.text}</p>
                <label className="mt-3 block text-sm">
                  Respuesta sugerida
                  <textarea value={comment.reply} onChange={(e) => setCommentReply(comment.id, e.target.value)} rows={3} className="mt-2 w-full rounded-2xl bg-paper px-3 py-2" />
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {network ? (
                    <button type="button" onClick={() => void openNetwork(network, comment.reply)} className="min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper">
                      Responder en {network}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => markComment(comment.id)}
                    className={`min-h-11 rounded-full px-4 text-sm font-medium ${comment.replied ? "bg-forest text-paper" : "bg-paper"}`}
                  >
                    {comment.replied ? "Marcada como respondida" : "Marcar respondida"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function Publicaciones() {
  const profile = useVis((s) => s.profile)!;
  const posts = useVis((s) => s.posts);
  const events = useVis((s) => s.events) ?? [];
  const today = new Date();
  const [view, setView] = useState<"calendario" | "lista">("calendario");
  const [cursor, setCursor] = useState({ year: today.getFullYear(), month: today.getMonth() });
  const [day, setDay] = useState(iso(today.getFullYear(), today.getMonth(), today.getDate()));
  const [openId, setOpenId] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const todayIso = iso(today.getFullYear(), today.getMonth(), today.getDate());

  const dated = useMemo(
    () =>
      posts.map((post) => ({
        post,
        date: events.find((event) => event.postId === post.id)?.date ?? "",
        network: networkId(post.channel),
      })),
    [posts, events],
  );
  const open = dated.find((item) => item.post.id === openId) ?? null;
  const onDay = dated.filter((item) => item.date === day);

  function chooseDay(date: string) {
    setDay(date);
    const found = dated.filter((item) => item.date === date);
    setOpenId(found[0]?.post.id ?? null);
  }

  useEffect(() => {
    if (!openId) return;
    sheetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [openId]);

  const grid = cells(cursor.year, cursor.month);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-4xl">Contenido</h2>
        <p className="mt-2 max-w-2xl text-navy/70">
          Calendario o lista. Al elegir una publicación se abre su ficha: texto, imagen, otras redes y, si los hay, comentarios o reseñas para contestar.
        </p>
      </div>
      <div className="flex gap-2">
        {(["calendario", "lista"] as const).map((item) => (
          <button key={item} type="button" onClick={() => setView(item)} className={`min-h-11 rounded-full px-4 text-sm capitalize ${view === item ? "bg-navy text-paper" : "bg-paper-2"}`}>
            {item === "calendario" ? "Calendario" : "Lista"}
          </button>
        ))}
      </div>

      {view === "calendario" ? (
        <section className="rounded-3xl p-3 shadow-card sm:p-5">
          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-label="Mes anterior" className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-2" onClick={() => { const next = new Date(cursor.year, cursor.month - 1, 1); setCursor({ year: next.getFullYear(), month: next.getMonth() }); }}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="font-display text-2xl capitalize">{MONTHS[cursor.month]} {cursor.year}</h3>
            <button type="button" aria-label="Mes siguiente" className="flex h-11 w-11 items-center justify-center rounded-full bg-paper-2" onClick={() => { const next = new Date(cursor.year, cursor.month + 1, 1); setCursor({ year: next.getFullYear(), month: next.getMonth() }); }}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-navy/45">
            {["L", "M", "X", "J", "V", "S", "D"].map((label) => <div key={label}>{label}</div>)}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {grid.map((number, index) => {
              if (!number) return <div key={`e-${index}`} />;
              const date = iso(cursor.year, cursor.month, number);
              const marks = dated.filter((item) => item.date === date).slice(0, 4);
              const on = date === day;
              return (
                <button key={date} type="button" onClick={() => chooseDay(date)} className={`flex min-h-14 flex-col items-center justify-center rounded-2xl text-sm ${on ? "bg-navy text-paper" : date === todayIso ? "bg-paper-2 ring-1 ring-forest" : "bg-paper-2"}`}>
                  <span className="tabular-nums">{number}</span>
                  {marks.length > 0 ? (
                    <span className="mt-1 flex gap-1">
                      {marks.map((item) => (
                        <span key={item.post.id} className="h-1.5 w-1.5 rounded-full" style={{ background: on ? "#F4EFE6" : item.network ? NETWORK_COLOR[item.network] : "#1F7A4D" }} />
                      ))}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
          {onDay.length > 1 ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {onDay.map((item) => (
                <button key={item.post.id} type="button" onClick={() => setOpenId(item.post.id)} className={`min-h-11 rounded-full px-3 text-sm ${openId === item.post.id ? "bg-forest text-paper" : "bg-paper-2"}`}>
                  {item.post.channel}
                </button>
              ))}
            </div>
          ) : null}
        </section>
      ) : (
        <ul className="space-y-2">
          {dated
            .slice()
            .sort((a, b) => a.date.localeCompare(b.date))
            .map((item) => (
              <li key={item.post.id}>
                <button type="button" onClick={() => { setOpenId(item.post.id); if (item.date) setDay(item.date); }} className={`flex min-h-14 w-full items-center gap-3 rounded-2xl bg-paper-2 px-3 text-left ${openId === item.post.id ? "ring-2 ring-navy" : ""}`}>
                  <span className="h-8 w-1.5 shrink-0 rounded-full" style={{ background: item.network ? NETWORK_COLOR[item.network as NetworkId] : "#1C3D36" }} />
                  <span className="min-w-0">
                    <span className="block text-xs text-navy/50">{item.date || item.post.when} · {item.post.channel}</span>
                    <span className="block truncate font-medium">{item.post.title}</span>
                  </span>
                </button>
              </li>
            ))}
        </ul>
      )}

      <div ref={sheetRef}>
        {open ? <Sheet post={open.post} onOpen={setOpenId} /> : <p className="text-sm text-navy/60">Elige un día o una fila. La ficha se abre debajo, con el texto, la imagen y la respuesta si alguien ha escrito.</p>}
      </div>
    </div>
  );
}
