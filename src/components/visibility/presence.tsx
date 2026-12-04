import type { WebDossier } from "@/lib/visibility/model";

const AI_LABEL: Record<string, string> = {
  visto: "Aparece en una página pública",
  "no-consta": "No aparece en lo público",
  "no-probado": "No se puede entrar en el producto",
};

export function Presence({ dossier }: { dossier: WebDossier }) {
  const reviews = dossier.googleReviews ?? [];
  const socials = dossier.socials ?? [];
  const ai = dossier.ai ?? [];
  const reviewsUrl = dossier.reviewsUrl || reviews[0]?.url || "";

  return (
    <div className="space-y-4">
      <section className="rounded-3xl bg-paper-2 p-4">
        <h3 className="font-display text-2xl">Reseñas de Google</h3>
        {reviewsUrl ? (
          <a
            href={reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-sm text-forest underline decoration-forest/30 underline-offset-4"
          >
            Ver las reseñas en Google
          </a>
        ) : (
          <p className="mt-2 text-sm text-navy/60">No ha quedado el enlace de la ficha.</p>
        )}
        {reviews.length > 0 ? (
          <ul className="mt-4 space-y-3">
            {reviews.map((review) => (
              <li key={`${review.author}-${review.text.slice(0, 24)}`} className="rounded-2xl bg-paper p-4">
                <p className="text-sm font-medium">
                  {review.author}
                  {review.stars ? <span className="text-navy/50"> · {review.stars} de 5</span> : null}
                </p>
                <p className="mt-2 text-sm text-navy/80">{review.text}</p>
                <a
                  href={review.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block break-words text-sm text-forest underline decoration-forest/30 underline-offset-4"
                >
                  Ver esta reseña
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-navy/60">No hemos podido copiar el texto de las reseñas. El enlace de arriba abre la ficha.</p>
        )}
      </section>

      <section className="rounded-3xl bg-paper-2 p-4">
        <h3 className="font-display text-2xl">Redes</h3>
        <p className="mt-1 text-sm text-navy/60">Instagram, Facebook, TikTok, LinkedIn y YouTube. Solo si hay un perfil con enlace.</p>
        {socials.length > 0 ? (
          <ul className="mt-3 space-y-2">
            {socials.map((social) => (
              <li key={social.url}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="break-words text-sm text-forest underline decoration-forest/30 underline-offset-4"
                >
                  {social.network}
                </a>
                {social.note ? <p className="text-sm text-navy/60">{social.note}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-navy/60">No ha aparecido ningún perfil público.</p>
        )}
      </section>

      <section className="rounded-3xl bg-paper-2 p-4">
        <h3 className="font-display text-2xl">Otras IAs</h3>
        <p className="mt-1 text-sm text-navy/60">
          No entramos en ChatGPT, Perplexity ni Gemini. Si una página pública los cita, el enlace va debajo.
        </p>
        <ul className="mt-3 space-y-3">
          {ai.map((item) => (
            <li key={item.name}>
              <p className="text-sm font-medium">
                {item.name} · {AI_LABEL[item.status] ?? item.status}
              </p>
              {item.detail ? <p className="text-sm text-navy/70">{item.detail}</p> : null}
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="break-words text-sm text-forest underline decoration-forest/30 underline-offset-4"
                >
                  Ver la fuente
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
