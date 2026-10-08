import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/AppShell";

export const Route = createFileRoute("/aide")({
  head: () => ({ meta: [
    { title: "Aide et contact — RéviseBF" },
    { name: "description", content: "Comment utiliser RéviseBF et nous contacter." },
    { property: "og:title", content: "Aide — RéviseBF" },
    { property: "og:description", content: "Questions fréquentes et contact." },
  ] }),
  component: () => (
    <Page title="Aide / Contact">
      <p><b>Réviser une leçon :</b> menu → Réviser par classe → ta classe → ta matière → une leçon.</p>
      <p><b>Mode classique :</b> choisis classe et matière, toutes les questions sont mélangées.</p>
      <p><b>Mode duel :</b> deux joueurs répondent aux mêmes questions sur le même téléphone ; le meilleur score gagne.</p>
      <p><b>Signaler une erreur dans une question :</b> contacte-nous par e-mail à <a className="text-primary" href="mailto:contact@revisebf.app">contact@revisebf.app</a>.</p>
    </Page>
  ),
});
