import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AppShell } from "@/components/AppShell";
import { Quiz, Resultat } from "@/components/Quiz";
import { getClasse, getMatiere, shuffle } from "@/data/curriculum";
import { saveResultat } from "@/lib/progress";

type S = { classe: string; matiere: string; lecon?: string | undefined };

export const Route = createFileRoute("/quiz")({
  validateSearch: (s: Record<string, unknown>): S => ({
    classe: String(s["classe"] ?? "6e"), matiere: String(s["matiere"] ?? "histoire-geographie"),
    lecon: s["lecon"] ? String(s["lecon"]) : undefined,
  }),
  head: () => ({ meta: [
    { title: "Quiz — RéviseBF" },
    { name: "description", content: "Réponds aux QCM et aux Vrai/Faux de ta leçon." },
    { property: "og:title", content: "Quiz — RéviseBF" },
    { property: "og:description", content: "Teste tes connaissances." },
  ] }),
  component: QuizPage,
});

function QuizPage() {
  const { classe, matiere, lecon } = Route.useSearch();
  const m = getMatiere(classe, matiere);
  const [run, setRun] = useState(0);
  const [score, setScore] = useState<number | null>(null);
  const [qs, setQs] = useState(() => (m ? shuffle(m.questions.filter((q) => !lecon || q.lecon === lecon)) : []));

  if (!m || qs.length === 0) return <AppShell><p>Aucune question disponible. <Link to="/classes" className="text-primary">Retour</Link></p></AppShell>;
  const titre = lecon ? m.lecons.find((l) => l.id === lecon)?.titre : m.nom;

  return (
    <AppShell title={`${getClasse(classe)!.nom} · ${titre}`}>
      {score === null ? (
        <Quiz key={run} questions={qs} onFinish={(s) => { setScore(s); saveResultat({ date: Date.now(), classe, matiere, score: s, total: qs.length, mode: "classique" }); }} />
      ) : (
        <Resultat score={score} total={qs.length} onRestart={() => { setQs(shuffle(qs)); setScore(null); setRun(run + 1); }} />
      )}
    </AppShell>
  );
}
