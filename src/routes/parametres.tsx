import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { getSettings, saveSettings, type Settings } from "@/lib/progress";
import { CLASSES } from "@/data/curriculum";

export const Route = createFileRoute("/parametres")({
  head: () => ({ meta: [
    { title: "Paramètres — RéviseBF" },
    { name: "description", content: "Règle les sons, le chronomètre et ta classe." },
    { property: "og:title", content: "Paramètres — RéviseBF" },
    { property: "og:description", content: "Personnalise ta révision." },
  ] }),
  component: Parametres,
});

function Parametres() {
  const [s, setS] = useState<Settings | null>(null);
  useEffect(() => setS(getSettings()), []);
  if (!s) return <AppShell>{null}</AppShell>;
  const set = (p: Partial<Settings>) => { const n = { ...s, ...p }; setS(n); saveSettings(n); };
  return (
    <AppShell>
      <h1 className="mb-4 font-display text-2xl font-bold">Paramètres</h1>
      <div className="space-y-3">
        {([["sons", "Sons"], ["chrono", "Chronomètre (30 s par question)"]] as const).map(([k, l]) => (
          <label key={k} className="feature-card flex items-center justify-between">
            <span className="font-medium">{l}</span>
            <input type="checkbox" className="h-5 w-5 accent-primary" checked={s[k]} onChange={(e) => set({ [k]: e.target.checked })} />
          </label>
        ))}
        <label className="feature-card flex items-center justify-between">
          <span className="font-medium">Ma classe</span>
          <select className="input w-36" value={s.classe} onChange={(e) => set({ classe: e.target.value })}>
            <option value="">—</option>
            {CLASSES.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </select>
        </label>
      </div>
    </AppShell>
  );
}
