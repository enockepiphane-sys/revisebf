import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Home, BookOpen, Play, Swords, BarChart3, Settings, Shield, Info, LifeBuoy } from "lucide-react";

const NAV = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/classes", label: "Réviser par classe", icon: BookOpen },
  { to: "/classique", label: "Mode classique", icon: Play },
  { to: "/duel", label: "Mode duel", icon: Swords },
  { to: "/progression", label: "Progression", icon: BarChart3 },
  { to: "/parametres", label: "Paramètres", icon: Settings },
  { to: "/confidentialite", label: "Confidentialité", icon: Shield },
  { to: "/a-propos", label: "À propos", icon: Info },
  { to: "/aide", label: "Aide / Contact", icon: LifeBuoy },
] as const;

export function AppShell({ children, title }: { children: ReactNode; title?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-3 px-4">
          <button aria-label="Ouvrir le menu" onClick={() => setOpen(true)} className="rounded-lg p-2 hover:bg-muted">
            <Menu className="h-5 w-5" />
          </button>
          <Link to="/" className="flex items-center gap-2 font-display font-bold">
            <span className="flag-dot" /> Révise<span className="text-primary">BF</span>
          </Link>
          {title && <span className="ml-auto truncate text-sm text-muted-foreground">{title}</span>}
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-foreground/40 animate-in fade-in" onClick={() => setOpen(false)} />
          <nav className="absolute left-0 top-0 flex h-full w-72 flex-col bg-card p-4 shadow-xl animate-in slide-in-from-left">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold">Menu</span>
              <button aria-label="Fermer" onClick={() => setOpen(false)} className="rounded-lg p-2 hover:bg-muted"><X className="h-5 w-5" /></button>
            </div>
            {NAV.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={() => setOpen(false)} activeOptions={{ exact: true }}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-muted"
                activeProps={{ className: "bg-primary/10 text-primary" }}>
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
      <main className="mx-auto max-w-3xl px-4 py-6">{children}</main>
    </div>
  );
}

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <AppShell>
      <h1 className="mb-4 font-display text-2xl font-bold">{title}</h1>
      <div className="space-y-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </AppShell>
  );
}
