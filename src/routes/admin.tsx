import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Wordmark } from "@/components/visibility/bits";
import { ResearchButton } from "@/components/visibility/research";
import { adminOpen, closeAdmin, openAdmin, passwordMatches } from "@/lib/visibility/admin-gate";
import { useCatalog, type DirectoryEntry } from "@/lib/visibility/catalog";
import { SECTORS, sectorLabel, type SectorId } from "@/lib/visibility/model";
import { useVis, useVisibilityReady } from "@/lib/visibility/store";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function AdminPage() {
  const [phase, setPhase] = useState<"wait" | "locked" | "open">("wait");

  useEffect(() => {
    setPhase(adminOpen() ? "open" : "locked");
  }, []);

  if (phase === "wait") return <main className="min-h-screen bg-paper" />;
  if (phase === "locked") return <Lock onOpen={() => setPhase("open")} />;

  return (
    <div className="min-h-screen bg-paper text-navy">
      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-5">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-navy/70">
          <ArrowLeft className="h-4 w-4" />
          Inicio
        </Link>
        <Wordmark />
      </header>
      <main className="mx-auto max-w-3xl space-y-10 px-5 pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-widest text-navy/50 uppercase">Admin</p>
            <h1 className="mt-2 font-display text-4xl">Diagnósticos y búsquedas</h1>
          </div>
          <button
            type="button"
            className="min-h-11 text-sm text-navy/60"
            onClick={() => {
              closeAdmin();
              setPhase("locked");
            }}
          >
            Cerrar
          </button>
        </div>
        <SavedDiagnostics />
        <Directories />
      </main>
    </div>
  );
}

function Lock({ onOpen }: { onOpen: () => void }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const ok = await passwordMatches(value);
    setBusy(false);
    if (!ok) {
      setError("No es la contraseña.");
      return;
    }
    openAdmin();
    setValue("");
    onOpen();
  }

  return (
    <div className="min-h-screen bg-paper text-navy">
      <header className="mx-auto flex max-w-md items-center justify-between px-5 py-5">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-navy/70">
          <ArrowLeft className="h-4 w-4" />
          Inicio
        </Link>
        <Wordmark />
      </header>
      <main className="mx-auto max-w-md px-5 pt-10">
        <p className="text-xs font-medium tracking-widest text-navy/50 uppercase">Admin</p>
        <h1 className="mt-2 font-display text-4xl">Entra para ver los diagnósticos</h1>
        <p className="mt-3 text-navy/70">La lista de locales y los directorios de búsqueda están detrás de esta puerta.</p>
        <form className="mt-8" onSubmit={(event) => void submit(event)}>
          <label className="block">
            <span className="text-sm font-medium">Contraseña</span>
            <input
              type="password"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="current-password"
              className="mt-2 min-h-12 w-full rounded-2xl bg-paper-2 px-4"
            />
          </label>
          {error ? <p className="mt-3 text-sm text-clay">{error}</p> : null}
          <button
            type="submit"
            disabled={busy || value.trim().length === 0}
            className="mt-4 min-h-12 rounded-full bg-navy px-5 text-sm font-medium text-paper disabled:opacity-50"
          >
            {busy ? "Comprobando…" : "Entrar"}
          </button>
        </form>
      </main>
    </div>
  );
}

function SavedDiagnostics() {
  const ready = useVisibilityReady();
  const records = useVis((s) => s.records);
  const applyProfile = useVis((s) => s.applyProfile);
  const setDossier = useVis((s) => s.setDossier);
  const removeRecord = useVis((s) => s.removeRecord);
  const navigate = useNavigate();

  return (
    <section>
      <h2 className="font-display text-3xl">Diagnósticos guardados</h2>
      <p className="mt-2 text-sm text-navy/70">Solo se ven aquí. Se guardan al terminar un diagnóstico.</p>
      {!ready || records.length === 0 ? (
        <p className="mt-4 text-sm text-navy/60">Todavía no hay ninguno.</p>
      ) : (
        <ul className="mt-4 grid gap-3">
          {records.map((record) => (
            <li key={record.id} className="rounded-3xl bg-paper-2 p-4">
              <p className="font-display text-2xl">{record.profile.name}</p>
              <p className="text-sm text-navy/60">
                {record.profile.city} · {sectorLabel(record.profile.sector)} · {record.score}/100 ·{" "}
                {new Date(record.savedAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  className="min-h-11 rounded-full bg-navy px-4 text-sm font-medium text-paper"
                  onClick={() => {
                    setDossier(record.dossier);
                    applyProfile(record.profile);
                    void navigate({ to: "/espacio" });
                  }}
                >
                  Abrir
                </button>
                <ResearchButton profile={record.profile} onDone={() => void navigate({ to: "/espacio" })} />
                <button type="button" className="min-h-11 px-2 text-sm text-navy/50" onClick={() => removeRecord(record.id)}>
                  Quitar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Directories() {
  const { entries, add, remove, restore } = useCatalog();
  const general = entries.filter((entry) => entry.sector === null);

  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-3xl">Dónde se busca</h2>
        <p className="mt-2 max-w-xl text-navy/70">
          La lista general se mira en todos los locales. La sectorial solo cuando el negocio es de ese sector.
        </p>
      </div>
      <DirectoryGroup
        title="General"
        hint="Google, Business, prensa y webs de la zona. Valen para cualquier local."
        entries={general}
        sector={null}
        onAdd={add}
        onRemove={remove}
      />
      <section className="space-y-6">
        <div>
          <h2 className="font-display text-3xl">Sectorial</h2>
          <p className="mt-2 text-sm text-navy/70">Un directorio de clínicas no se usa para un bar, y al revés.</p>
        </div>
        {SECTORS.map((sector) => (
          <DirectoryGroup
            key={sector.id}
            title={sector.label}
            entries={entries.filter((entry) => entry.sector === sector.id)}
            sector={sector.id}
            onAdd={add}
            onRemove={remove}
          />
        ))}
      </section>
      <button type="button" className="text-sm text-navy/50 underline decoration-navy/20 underline-offset-4" onClick={restore}>
        Volver a la lista inicial
      </button>
    </div>
  );
}

function DirectoryGroup({
  title,
  hint,
  entries,
  sector,
  onAdd,
  onRemove,
}: {
  title: string;
  hint?: string;
  entries: DirectoryEntry[];
  sector: SectorId | null;
  onAdd: (input: { name: string; host: string; sector: SectorId | null }) => string;
  onRemove: (id: string) => void;
}) {
  const [name, setName] = useState("");
  const [host, setHost] = useState("");
  const [error, setError] = useState("");

  return (
    <section className="rounded-3xl bg-paper-2 p-4">
      <h2 className="font-display text-2xl">{title}</h2>
      {hint ? <p className="mt-1 text-sm text-navy/60">{hint}</p> : null}
      {sector ? <p className="mt-1 text-xs tracking-widest text-navy/40 uppercase">{sectorLabel(sector)}</p> : null}
      <ul className="mt-3 divide-y divide-paper">
        {entries.length === 0 ? <li className="py-3 text-sm text-navy/50">Todavía no hay directorios en este sector.</li> : null}
        {entries.map((entry) => (
          <li key={entry.id} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="font-medium">{entry.name}</p>
              <a
                href={`https://${entry.host}`}
                target="_blank"
                rel="noreferrer"
                className="block truncate text-sm text-forest underline decoration-forest/30 underline-offset-4"
              >
                {entry.host}
              </a>
            </div>
            <button type="button" className="min-h-11 shrink-0 px-2 text-sm text-clay" onClick={() => onRemove(entry.id)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>
      <form
        className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          const message = onAdd({ name, host, sector });
          setError(message);
          if (!message) {
            setName("");
            setHost("");
          }
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nombre"
          className="min-h-12 rounded-2xl bg-paper px-3"
          aria-label={`Nombre del directorio, ${title}`}
        />
        <input
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="dominio.es"
          className="min-h-12 rounded-2xl bg-paper px-3"
          aria-label={`Dominio, ${title}`}
          inputMode="url"
        />
        <button type="submit" className="min-h-12 rounded-full bg-navy px-4 text-sm font-medium text-paper">
          Añadir
        </button>
      </form>
      {error ? <p className="mt-2 text-sm text-clay">{error}</p> : null}
    </section>
  );
}
