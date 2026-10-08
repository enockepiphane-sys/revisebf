import { createFileRoute, Link } from "@tanstack/react-router";
import { Play, Swords, BookOpen, BarChart3, Settings, LifeBuoy } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { CLASSES, TOTAL_QUESTIONS } from "@/data/curriculum";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RéviseBF — Quiz de révision de la 6e à la Terminale" },
      { name: "description", content: "Révise l'Histoire-Géographie, les SVT, la Physique-Chimie et plus, de la 6e à la Terminale, avec des quiz adaptés aux élèves du Burkina Faso." },
      { property: "og:title", content: "RéviseBF — Quiz pour les élèves du Burkina Faso" },
      { property: "og:description", content: "QCM, Vrai/Faux, mode duel et suivi de progression, de la 6e à la Terminale." },
    ],
  }),
  component: Index,
});

const CARTES = [
  { to: "/classique", titre: "Mode classique", texte: "Choisis ta classe et ta matière, puis lance un quiz.", icon: Play, tone: "tone-green" },
  { to: "/duel", titre: "Mode duel", texte: "Affronte un camarade sur le même téléphone.", icon: Swords, tone: "tone-red" },
  { to: "/classes", titre: "Réviser par classe", texte: "Parcours les leçons de la 6e à la Terminale.", icon: BookOpen, tone: "tone-gold" },
  { to: "/progression", titre: "Progression", texte: "Tes scores et statistiques par matière.", icon: BarChart3, tone: "tone-green" },
  { to: "/parametres", titre: "Paramètres", texte: "Sons, chronomètre et classe par défaut.", icon: Settings, tone: "tone-gold" },
  { to: "/aide", titre: "Aide", texte: "Comment utiliser l'application.", icon: LifeBuoy, tone: "tone-red" },
] as const;

function Index() {
  return (
    <AppShell>
      <section className="hero">
        <p className="text-xs font-semibold uppercase tracking-widest opacity-80">Burkina Faso · 6e → Terminale</p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight sm:text-4xl">Révise mieux, chaque jour.</h1>
        <p className="mt-2 max-w-md text-sm opacity-90">QCM et Vrai/Faux par classe, matière et leçon. {CLASSES.length} classes, {TOTAL_QUESTIONS} questions pour commencer.</p>
        <div className="mt-5 flex gap-2">
          <Link to="/classique" className="btn-hero">Commencer</Link>
          <Link to="/duel" className="btn-hero-ghost">Lancer un duel</Link>
        </div>
      </section>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CARTES.map(({ to, titre, texte, icon: Icon, tone }) => (
          <Link key={to} to={to} className="feature-card">
            <span className={`icon-badge ${tone}`}><Icon className="h-5 w-5" /></span>
            <span className="mt-3 block font-display font-semibold">{titre}</span>
            <span className="mt-1 block text-xs text-muted-foreground">{texte}</span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
