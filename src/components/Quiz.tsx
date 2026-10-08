import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Check, X, Timer } from "lucide-react";
import type { Question } from "@/data/curriculum";
import { getSettings } from "@/lib/progress";

const TEMPS = 30;

function bip(ok: boolean) {
  if (!getSettings().sons) return;
  try {
    const ctx = new AudioContext(); const o = ctx.createOscillator(); const g = ctx.createGain();
    o.frequency.value = ok ? 880 : 220; g.gain.value = 0.08; o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.15);
  } catch { /* audio indisponible */ }
}

export function Quiz({ questions, joueur, onFinish }: { questions: Question[]; joueur?: string; onFinish: (score: number) => void }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [choix, setChoix] = useState<number | boolean | null>(null);
  const [t, setT] = useState(TEMPS);
  const chrono = useMemo(() => getSettings().chrono, []);
  const q = questions[i]!;
  const repondu = choix !== null;

  useEffect(() => { setT(TEMPS); }, [i]);
  useEffect(() => {
    if (!chrono || repondu) return;
    if (t <= 0) { setChoix(-1); bip(false); return; }
    const id = setTimeout(() => setT(t - 1), 1000);
    return () => clearTimeout(id);
  }, [t, repondu, chrono]);

  const repondre = (v: number | boolean) => {
    if (repondu) return;
    setChoix(v);
    const ok = v === q.answer;
    bip(ok);
    if (ok) setScore((s) => s + 1);
  };
  const suivant = () => {
    if (i + 1 >= questions.length) onFinish(score);
    else { setI(i + 1); setChoix(null); }
  };

  const etat = (v: number | boolean) =>
    !repondu ? "answer" : v === q.answer ? "answer-correct" : v === choix ? "answer-wrong" : "answer opacity-60";

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">{joueur ? `${joueur} · ` : ""}Question {i + 1}/{questions.length}</span>
        {chrono && <span className={`flex items-center gap-1 font-mono ${t <= 5 ? "text-destructive" : "text-muted-foreground"}`}><Timer className="h-4 w-4" />{t}s</span>}
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full bg-primary transition-all" style={{ width: `${((i + (repondu ? 1 : 0)) / questions.length) * 100}%` }} /></div>
      <div className="card-soft">
        <span className="chip">{q.type === "qcm" ? "QCM" : "Vrai ou Faux"}</span>
        <h2 className="mt-3 font-display text-lg font-semibold leading-snug">{q.q}</h2>
      </div>
      <div className="grid gap-2.5">
        {q.type === "qcm"
          ? (q as Extract<Question, { type: "qcm" }>).options.map((o: string, k: number) => (
              <button key={k} onClick={() => repondre(k)} className={etat(k)}>
                <span className="opt-letter">{String.fromCharCode(65 + k)}</span>{o}
              </button>
            ))
          : [true, false].map((v) => (
              <button key={String(v)} onClick={() => repondre(v)} className={etat(v)}>
                {v ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}{v ? "Vrai" : "Faux"}
              </button>
            ))}
      </div>
      {repondu && (
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">{choix === q.answer ? "✅ Bonne réponse !" : choix === -1 ? "⏱ Temps écoulé" : "❌ Mauvaise réponse"}</p>
          <button onClick={suivant} className="btn-primary">{i + 1 >= questions.length ? "Voir le résultat" : "Suivante"}</button>
        </div>
      )}
    </div>
  );
}

export function Resultat({ score, total, onRestart }: { score: number; total: number; onRestart: () => void }) {
  const pct = Math.round((score / total) * 100);
  return (
    <div className="card-soft space-y-4 text-center">
      <div className="text-5xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
      <p className="font-display text-4xl font-bold">{score}/{total}</p>
      <p className="text-muted-foreground">{pct >= 80 ? "Excellent travail !" : pct >= 50 ? "Bien, continue tes efforts." : "Révise la leçon et réessaie."}</p>
      <div className="flex justify-center gap-2">
        <button onClick={onRestart} className="btn-primary">Recommencer</button>
        <Link to="/" className="btn-ghost">Accueil</Link>
      </div>
    </div>
  );
}
