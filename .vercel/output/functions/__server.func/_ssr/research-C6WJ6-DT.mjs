import { i as __toESM } from "../_runtime.mjs";
import { p as applySignals } from "./model-0x2P62br.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as useVis } from "./store-B8IpEYCh.mjs";
import { i as useCatalog, n as hostsFor, r as lookupBusiness } from "./lookup.functions-BB3LCdvi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/research-C6WJ6-DT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResearchButton({ profile, label = "Volver a buscar", onDone }) {
	const { entries } = useCatalog();
	const setDossier = useVis((s) => s.setDossier);
	const applyProfile = useVis((s) => s.applyProfile);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function go() {
		setBusy(true);
		setError("");
		try {
			const res = await lookupBusiness({ data: {
				name: profile.name.trim(),
				city: profile.city.trim(),
				sites: hostsFor(entries, profile.sector)
			} });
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		disabled: busy,
		onClick: () => void go(),
		className: "min-h-11 rounded-full bg-paper-2 px-4 text-sm font-medium text-navy disabled:opacity-60",
		children: busy ? "Buscando…" : label
	}), error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 text-sm text-clay",
		children: error
	}) : null] });
}
//#endregion
export { ResearchButton as t };
