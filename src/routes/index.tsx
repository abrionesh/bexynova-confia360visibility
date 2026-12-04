import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { ScoreRing, Wordmark } from "@/components/visibility/bits";
import { AREAS, EXAMPLE, PLANS, diagnose, sectorLabel } from "@/lib/visibility/model";
import { useVis, useVisibilityReady } from "@/lib/visibility/store";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const ready = useVisibilityReady();
  const profile = useVis((s) => s.profile);
  const applyProfile = useVis((s) => s.applyProfile);
  const navigate = useNavigate();
  const sample = diagnose(EXAMPLE);

  return (
    <div className="min-h-screen bg-paper text-navy">
      <header className="bg-navy text-paper">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
          <Wordmark light />
          <div className="flex items-center gap-4">
            <Link to="/admin" className="min-h-11 text-sm text-paper/80">
              Admin
            </Link>
            {ready && profile ? (
            <Link to="/espacio" className="min-h-11 rounded-full bg-lime px-4 py-2 text-sm font-medium text-navy">
              Tu panel
            </Link>
          ) : (
            <Link to="/diagnostico" search={{}} className="min-h-11 text-sm text-paper/80">
              Diagnóstico
            </Link>
          )}
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl items-end gap-10 px-5 pb-14 pt-6 md:grid-cols-[1.15fr_0.85fr] md:pb-20">
          <div>
            <p className="text-xs font-medium tracking-widest text-lime uppercase">Presencia local</p>
            <h1 className="mt-4 max-w-xl font-display text-5xl leading-none text-paper md:text-6xl">
              Tu negocio funciona. Ahora haz que te encuentren.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-paper/75">
              Confía360 Visibility busca el local por su nombre, reúne lo que haya en internet y lo deja en tres acciones.
              Tú confirmas. Nada se publica solo.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/diagnostico"
                search={{}}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-lime px-5 font-medium text-navy"
              >
                Empezar con mi negocio
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-full px-5 text-paper ring-1 ring-paper/25"
                onClick={() => {
                  applyProfile(EXAMPLE);
                  void navigate({ to: "/espacio" });
                }}
              >
                Abrir el caso de Getafe
              </button>
            </div>
            <p className="mt-4 text-sm text-paper/55">
              El caso es Peluquería Luna, un ejemplo. No entra en ninguna cuenta de Google.
            </p>
          </div>

          <article className="rounded-3xl bg-paper p-3 text-navy shadow-card">
            <div className="rounded-2xl bg-paper-2 p-5">
              <p className="text-xs font-medium tracking-widest text-navy/50 uppercase">Informe de ejemplo</p>
              <div className="mt-4 flex items-center gap-4">
                <ScoreRing score={sample.total} />
                <div>
                  <p className="font-display text-2xl">{EXAMPLE.name}</p>
                  <p className="text-sm text-navy/60">
                    {EXAMPLE.city} · {sectorLabel(EXAMPLE.sector)}
                  </p>
                  <p className="mt-2 text-sm font-medium text-forest">{sample.band.label}</p>
                </div>
              </div>
              <ol className="mt-5 space-y-3">
                {sample.priorities.map((item, index) => (
                  <li key={item.area} className="flex gap-3 text-sm">
                    <span className="font-display text-lg text-forest">{index + 1}</span>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="font-display text-3xl md:text-4xl">Qué busca, y qué no inventa</h2>
          <p className="mt-3 max-w-2xl text-navy/70">
            A partir del nombre del local recorre lo público: ficha, reseñas, web, redes y los directorios del admin.
            Si un dato no aparece, no lo rellena. Cada fuente lleva su enlace. Tú confirmas antes de que cuente.
          </p>
          <ul className="mt-8 divide-y divide-paper-2 border-y border-paper-2">
            {AREAS.map((area) => (
              <li key={area.id} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:items-baseline">
                <span className="font-medium">{area.label}</span>
                <span className="text-navy/70">{area.question}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-navy text-paper">
          <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 md:grid-cols-3">
            {[
              ["Hazlo tú", "Guía corta, en el orden correcto, con el texto listo para copiar."],
              ["Con ayuda", "Una sesión breve. Compartes pantalla y sales con la tarea hecha."],
              ["Lo hace Confía360", "El equipo lo ejecuta. Tú apruebas antes de que nada se publique."],
            ].map(([title, text]) => (
              <div key={title}>
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="mt-2 text-paper/70">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">Precios que no dejan fuera al autónomo</h2>
              <p className="mt-3 max-w-xl text-navy/70">
                Propuesta. Aquí no se cobra nada: sirve para ver el camino, del diagnóstico gratis al acompañamiento.
              </p>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`flex flex-col rounded-3xl p-5 ${plan.featured ? "bg-forest text-paper" : "bg-paper shadow-card"}`}
              >
                <p className={`text-xs tracking-widest uppercase ${plan.featured ? "text-lime" : "text-navy/50"}`}>
                  {plan.featured ? "Por dónde empezar" : plan.who}
                </p>
                <h3 className="mt-3 font-display text-2xl">{plan.name}</h3>
                <p className="mt-2 font-display text-4xl tabular-nums">
                  {plan.price}
                  {plan.period ? <span className="text-lg">{plan.period}</span> : null}
                </p>
                {!plan.featured ? <p className="mt-1 text-sm text-navy/60">{plan.who}</p> : <p className="mt-1 text-sm text-paper/70">{plan.who}</p>}
                <ul className="mt-4 space-y-2 text-sm">
                  {plan.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.featured ? "text-lime" : "text-forest"}`} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 pb-20">
          <div className="rounded-3xl bg-paper-2 px-6 py-10 md:px-10">
            <p className="max-w-2xl font-display text-3xl leading-tight md:text-4xl">
              No te vendemos tecnología. Te ayudamos a que te vean, te escriban y no se pierda el mensaje.
            </p>
            <Link
              to="/diagnostico"
              search={{}}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-navy px-5 font-medium text-paper"
            >
              Hacer el diagnóstico
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
