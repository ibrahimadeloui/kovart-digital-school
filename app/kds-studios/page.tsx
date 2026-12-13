import type { Metadata } from "next";
import { StudiosShowcase } from "@/components/studios-showcase";

export const metadata: Metadata = {
  title: "KDS Studios — Production Audiovisuelle, Drone & Réalisations | Kovart Digital",
  description:
    "Découvrez KDS Studios à Porto-Novo : photographie professionnelle, production vidéo, prises de vues drone stabilisé & FPV, design graphique et portfolio interactif 3D de nos réalisations.",
};

export default function KdsStudiosPage() {
  return (
    <main id="contenu">
      <StudiosShowcase />
    </main>
  );
}
