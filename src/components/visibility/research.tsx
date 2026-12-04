import { useState } from "react";
import { hostsFor, useCatalog } from "@/lib/visibility/catalog";
import { lookupBusiness } from "@/lib/visibility/lookup.functions";
import { applySignals, type Profile } from "@/lib/visibility/model";
import { useVis } from "@/lib/visibility/store";

export function ResearchButton({
  profile,
  label = "Volver a buscar",
  onDone,
}: {
  profile: Profile;
  label?: string;
  onDone?: () => void;
}) {
  const { entries } = useCatalog();
  const setDossier = useVis((s) => s.setDossier);
  const applyProfile = useVis((s) => s.applyProfile);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function go() {
    setBusy(true);
    setError("");
    try {
      const res = await lookupBusiness({
        data: { name: profile.name.trim(), city: profile.city.trim(), sites: hostsFor(entries, profile.sector) },
      });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setDossier(res.dossier);
      applyProfile(applySignals(profile, res.signals));
      onDone?.();
    } catch {
      setError("La búsqueda no ha respondido.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        disabled={busy}
        onClick={() => void go()}
        className="min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium text-navy disabled:opacity-60"
      >
        {busy ? "Buscando…" : label}
      </button>
      {error ? <p className="mt-2 text-sm text-clay">{error}</p> : null}
    </div>
  );
}
