import { useEffect, useState } from "react";
import { loadBlob } from "@/lib/visibility/media";
import { NETWORK_COLOR, networkId, type NetworkId, type PostIdea } from "@/lib/visibility/model";

function useBlobUrl(id: string | null) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!id) return;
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

function Visual({ post, tall, dark }: { post: PostIdea; tall?: boolean; dark?: boolean }) {
  const image = (post.media ?? []).find((item) => item.kind === "image");
  const video = (post.media ?? []).find((item) => item.kind === "video");
  const url = useBlobUrl(image?.id ?? video?.id ?? null);
  const box = tall ? "aspect-[9/16] max-h-80" : "aspect-square";
  if (url && video && !image) return <video src={url} controls className={`${box} w-full object-cover ${dark ? "bg-navy" : ""}`} />;
  if (url) return <img src={url} alt="" className={`${box} w-full object-cover`} />;
  return (
    <div className={`${box} flex items-end p-3 ${dark ? "bg-navy text-paper/70" : "bg-paper-2 text-navy/50"}`}>
      <p className="text-sm">{post.photoHint}</p>
    </div>
  );
}

export function PostPreview({ post, name, city }: { post: PostIdea; name: string; city: string }) {
  const network = networkId(post.channel) ?? "Google";
  const color = NETWORK_COLOR[network as NetworkId];
  const caption = <p className="whitespace-pre-wrap text-sm leading-relaxed">{post.copy}</p>;

  if (network === "TikTok") {
    return (
      <article className="relative mx-auto max-w-xs overflow-hidden rounded-3xl bg-navy text-paper" style={{ boxShadow: `inset 0 0 0 3px ${color}` }}>
        <Visual post={post} tall dark />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/80 to-transparent p-4">
          <p className="text-sm font-medium">{name}</p>
          <p className="mt-1 text-sm text-paper/85">{post.title}</p>
        </div>
      </article>
    );
  }

  if (network === "WhatsApp") {
    return (
      <article className="rounded-3xl bg-[#ECE5DD] p-4">
        <p className="text-xs font-medium" style={{ color }}>WhatsApp · {name}</p>
        <div className="mt-3 max-w-sm rounded-2xl rounded-tl-sm bg-paper px-3 py-2 shadow-card">
          {caption}
          <p className="mt-1 text-right text-xs text-navy/40">{city}</p>
        </div>
      </article>
    );
  }

  if (network === "Google") {
    return (
      <article className="overflow-hidden rounded-3xl bg-paper shadow-card">
        <div className="h-1.5" style={{ background: color }} />
        <div className="p-4">
          <p className="text-xs font-medium tracking-widest uppercase" style={{ color }}>Novedad · Google</p>
          <h4 className="mt-2 font-display text-2xl">{post.title}</h4>
          <div className="mt-3">{caption}</div>
          <p className="mt-3 text-sm text-navy/55">{name} · {city}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-3xl bg-paper shadow-card">
      <div className="h-1.5" style={{ background: color }} />
      <header className="flex items-center gap-3 px-4 py-3">
        <span className="h-9 w-9 rounded-full" style={{ background: color }} />
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-navy/50">{network} · {city}</p>
        </div>
      </header>
      {network === "Facebook" || network === "LinkedIn" ? <div className="px-4 pb-3">{caption}</div> : null}
      <Visual post={post} />
      {network === "Instagram" || network === "YouTube" ? <div className="px-4 py-3">{caption}</div> : null}
    </article>
  );
}
