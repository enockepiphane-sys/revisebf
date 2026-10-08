import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/AppShell";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({ meta: [
    { title: "Politique de confidentialité — RéviseBF" },
    { name: "description", content: "Comment RéviseBF traite tes données." },
    { property: "og:title", content: "Confidentialité — RéviseBF" },
    { property: "og:description", content: "Tes données restent sur ton téléphone." },
  ] }),
  component: () => (
    <Page title="Politique de confidentialité">
      <p>RéviseBF ne demande aucun compte et ne collecte aucune donnée personnelle.</p>
      <p>Tes scores, ta classe et tes réglages sont enregistrés uniquement sur ton appareil. Tu peux les effacer à tout moment depuis la page Progression.</p>
      <p>Aucune publicité ni aucun traceur n'est utilisé.</p>
    </Page>
  ),
});
