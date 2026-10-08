import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Picker } from "@/components/Picker";
import { Quiz } from "@/components/Quiz";
import { getMatiere, shuffle, type Question } from "@/data/curriculum";
import { saveResultat } from "@/lib/progress";

export const Route = createFileRoute("/duel")({
  head: () => ({ meta: [
    { title: "Mode duel — RéviseBF" },
    { name: "description", content: "Affronte un camarade sur les mêmes questions." },
    { property: "og:title", content: "Mode duel — RéviseBF" },
    { property: "og:description", content: "Deux joueurs, mêmes questions, un seul gagnant." },
  ] }),
  component: Duel,
});

type Etat = { phase: "setup" } | { phase: "jeu"; tour: 0 | 1; qs: Question[]; scores: number[]; classe: string; matiere: string } | { phase: "fin"; scores: number[]; total: number };

function Duel() {
  const [noms, setNoms] = useState(["Joueur 1", "Joueur 2"]);
  const [e, setE] = useState<Etat>({ phase: "setup" });

  if (e.phase === "setup") return (
    <AppShell>
      <h1 className="mb-1 font-display text-2xl font-bold">⚔️ Mode duel</h1>
      <p className="mb-5 text-sm text-muted-foreground">Chaque joueur répond aux mêmes questions à tour de rôle sur ce téléphone.</p>
      <div className="mb-5 grid grid-cols-2 gap-2">
        {noms.map((n, k) => (
          <input key={k} value={n} onChange={(ev) => setNoms(noms.map((x, j) => (j === k ? ev.target.value : x)))} className="input" aria-label={`Nom du joueur ${k + 1}`} />
        ))}
      </div>
      <Picker cta="Commencer le duel" onPick={(classe, matiere) => setE({ phase: "jeu", tour: 0, qs: shuffle(getMatiere(classe, matiere)!.questions), scores: [], classe, matiere })} />
    </AppShell>
  );

  if (e.phase === "jeu") return (
    <AppShell title="Duel">
      <Quiz key={e.tour} questions={e.qs} joueur={noms[e.tour]!} onFinish={(s) => {
        const scores = [...e.scores, s];
        if (e.tour === 0) { alert(`${noms[0]} a terminé. Passe le téléphone à ${noms[1]} !`); setE({ ...e, tour: 1, scores }); }
        else { saveResultat({ date: Date.now(), classe: e.classe, matiere: e.matiere, score: Math.max(...scores), total: e.qs.length, mode: "duel" }); setE({ phase: "fin", scores, total: e.qs.length }); }
      }} />
    </AppShell>
  );

  const [a = 0, b = 0] = e.scores;
  return (
    <AppShell title="Duel">
      <div className="card-soft space-y-4 text-center">
        <div className="text-5xl">🏆</div>
        <p className="font-display text-2xl font-bold">{a === b ? "Égalité !" : `${noms[a > b ? 0 : 1]} gagne !`}</p>
        <div className="grid grid-cols-2 gap-3">
          {noms.map((n, k) => <div key={k} className="rounded-xl bg-muted p-3"><p className="text-sm">{n}</p><p className="font-display text-2xl font-bold">{e.scores[k]}/{e.total}</p></div>)}
        </div>
        <button onClick={() => setE({ phase: "setup" })} className="btn-primary">Nouveau duel</button>
      </div>
    </AppShell>
  );
}
