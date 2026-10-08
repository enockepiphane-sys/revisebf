import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/AppShell";

export const Route = createFileRoute("/a-propos")({
  head: () => ({ meta: [
    { title: "À propos — RéviseBF" },
    { name: "description", content: "Une application de révision pour les élèves du Burkina Faso." },
    { property: "og:title", content: "À propos — RéviseBF" },
    { property: "og:description", content: "Notre mission : aider chaque élève à réussir." },
  ] }),
  component: () => (
    <Page title="À propos">
      <p>RéviseBF aide les élèves du Burkina Faso, de la 6e à la Terminale, à réviser leurs cours grâce à des QCM et des questions Vrai/Faux.</p>
      <p>Matières disponibles : Histoire-Géographie, SVT, Physique-Chimie (à partir de la 4e) et Mathématiques (6e et 5e). De nouvelles leçons et questions sont ajoutées régulièrement.</p>
      <p>Les questions sont des aides à la révision : réfère-toi toujours à ton cours et à ton enseignant.</p>
    </Page>
  ),
});
