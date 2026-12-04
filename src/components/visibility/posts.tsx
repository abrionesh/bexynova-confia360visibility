import { useEffect, useState } from "react";
import { CopyButton } from "@/components/visibility/bits";
import { dropBlob, loadBlob, saveBlob } from "@/lib/visibility/media";
import { makeMedia } from "@/lib/visibility/media.functions";
import type { PostIdea, PostMedia } from "@/lib/visibility/model";
import { useVis } from "@/lib/visibility/store";

function useBlobUrl(id: string) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    let current: string | null = null;
    void loadBlob(id).then((blob) => {
      if (!alive || !blob) return;
      current = URL.createObjectURL(blob);
      setUrl(current);
    });
    return () => {
      alive = false;
      if (current) URL.revokeObjectURL(current);
    };
  }, [id]);
  return url;
}

async function imageData(blob: Blob) {
  const bitmap = await createImageBitmap(blob);
  const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(8, Math.round(bitmap.width * scale));
  canvas.height = Math.max(8, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}

function Frame({ item, onRemove }: { item: PostMedia; onRemove: () => void }) {
  const url = useBlobUrl(item.id);
  return (
    <figure className="overflow-hidden rounded-2xl bg-paper-2">
      {url && item.kind === "image" ? <img src={url} alt="" className="aspect-square w-full object-cover" /> : null}
      {url && item.kind === "video" ? <video src={url} controls className="aspect-square w-full bg-navy object-cover" /> : null}
      {!url ? <div className="aspect-square w-full bg-paper-2" /> : null}
      <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="truncate text-xs text-navy/60">{item.name}</span>
        <button type="button" className="min-h-11 text-sm text-navy/60" onClick={onRemove}>
          Quitar
        </button>
      </figcaption>
    </figure>
  );
}

export function PostCard({ post }: { post: PostIdea }) {
  const togglePost = useVis((s) => s.togglePost);
  const addPostMedia = useVis((s) => s.addPostMedia);
  const removePostMedia = useVis((s) => s.removePostMedia);
  const media = post.media ?? [];
  const [prompt, setPrompt] = useState(`${post.title}. ${post.copy}`);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [source, setSource] = useState("");

  async function keep(mime: string, base64: string, kind: PostMedia["kind"], name: string) {
    const blob = await fetch(`data:${mime};base64,${base64}`).then((res) => res.blob());
    const id = `media-${Date.now()}`;
    await saveBlob(id, blob);
    addPostMedia(post.id, { id, kind, name });
  }

  async function generate(kind: "image" | "video", fromImage: boolean) {
    setError("");
    setBusy(kind === "video" ? "El vídeo puede tardar un minuto." : "Generando la imagen.");
    try {
      let image = "";
      if (fromImage) {
        if (!source) {
          setError("Elige antes una imagen del borrador.");
          return;
        }
        const blob = await loadBlob(source);
        if (!blob) {
          setError("No se ha encontrado esa imagen.");
          return;
        }
        image = await imageData(blob);
      }
      let pending = "";
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const result = await makeMedia({ data: { kind, prompt, image, requestId: pending } });
        if (!result.ok) {
          setError(result.error);
          return;
        }
        if ("pending" in result) {
          pending = result.pending;
          setBusy("El vídeo sigue generándose.");
          continue;
        }
        await keep(result.mime, result.base64, kind, kind === "video" ? "Vídeo generado" : "Imagen generada");
        return;
      }
      setError("El vídeo sigue en marcha. Vuelve a pedirlo en un momento.");
    } catch {
      setError("No se ha podido generar. Puedes subir un archivo.");
    } finally {
      setBusy("");
    }
  }

  async function upload(files: FileList | null) {
    setError("");
    if (!files) return;
    for (const file of [...files].slice(0, 4)) {
      const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : null;
      if (!kind) continue;
      if (file.size > (kind === "video" ? 18_000_000 : 6_000_000)) {
        setError("Ese archivo pesa demasiado. Prueba con uno más corto o más pequeño.");
        continue;
      }
      const id = `media-${Date.now()}-${file.name.slice(0, 12)}`;
      await saveBlob(id, file);
      addPostMedia(post.id, { id, kind, name: file.name });
    }
  }

  return (
    <article className="rounded-3xl p-5 shadow-card">
      <p className="text-xs tracking-widest text-navy/45 uppercase">
        {post.when} · {post.channel} · {post.format}
      </p>
      <h3 className="mt-2 font-display text-2xl">{post.title}</h3>
      <p className="mt-3 text-sm">{post.copy}</p>
      <p className="mt-3 text-sm text-navy/60">Foto: {post.photoHint}</p>

      {media.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {media.map((item) => (
            <li key={item.id}>
              <Frame
                item={item}
                onRemove={() => {
                  void dropBlob(item.id);
                  removePostMedia(post.id, item.id);
                  if (source === item.id) setSource("");
                }}
              />
              {item.kind === "image" ? (
                <button type="button" className={`mt-1 min-h-11 text-sm ${source === item.id ? "text-forest" : "text-navy/60"}`} onClick={() => setSource(item.id)}>
                  {source === item.id ? "Imagen elegida para generar" : "Usar para generar"}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}

      <label className="mt-4 block text-sm">
        Texto para generar la imagen o el vídeo
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={3} className="mt-2 w-full rounded-2xl bg-paper-2 px-3 py-2" />
      </label>
      {busy ? <p className="mt-2 text-sm text-navy/60">{busy}</p> : null}
      {error ? <p className="mt-2 text-sm text-clay">{error}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={`${post.title}\n\n${post.copy}`} label="Copiar texto" />
        <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-paper-2 px-4 text-sm font-medium">
          Subir imagen o vídeo
          <input
            type="file"
            accept="image/*,video/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              void upload(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        <button type="button" disabled={!!busy} className="min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper disabled:opacity-50" onClick={() => void generate("image", false)}>
          Generar imagen
        </button>
        <button type="button" disabled={!!busy} className="min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50" onClick={() => void generate("video", false)}>
          Generar vídeo
        </button>
        <button type="button" disabled={!!busy || !source} className="min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50" onClick={() => void generate("image", true)}>
          Variante desde la imagen
        </button>
        <button type="button" disabled={!!busy || !source} className="min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium disabled:opacity-50" onClick={() => void generate("video", true)}>
          Vídeo desde la imagen
        </button>
        <button
          type="button"
          onClick={() => togglePost(post.id)}
          className={`min-h-11 rounded-full px-4 text-sm font-medium ${post.approved ? "bg-forest text-paper" : "bg-paper-2"}`}
        >
          {post.approved ? "Aprobado para publicar" : "Aprobar"}
        </button>
      </div>
    </article>
  );
}
