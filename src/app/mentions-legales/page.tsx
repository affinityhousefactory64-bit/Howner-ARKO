import type { Metadata } from "next";
import { LegalShell, LegalBlock } from "@/components/site/LegalShell";

export const metadata: Metadata = {
  title: "Mentions légales — HOWNER · ARKO",
  robots: { index: true, follow: true },
};

export default function MentionsLegales() {
  return (
    <LegalShell
      title="Mentions légales"
      intro="Informations légales relatives au site et à l’éditeur. Les coordonnées complètes sont précisées à la mise en ligne commerciale."
    >
      <LegalBlock h="Éditeur">
        <p>HOWNER — marque ARKO.</p>
        <p>Forme juridique, capital, RCS et SIREN : à compléter.</p>
        <p>Siège social : Pays Basque (France) — adresse à compléter.</p>
        <p>Fondateur : Puigbo.</p>
      </LegalBlock>
      <LegalBlock h="Directeur de la publication">
        <p>À compléter.</p>
      </LegalBlock>
      <LegalBlock h="Hébergeur">
        <p>À compléter (nom, adresse, contact de l’hébergeur).</p>
      </LegalBlock>
      <LegalBlock h="Propriété intellectuelle">
        <p>
          L’ensemble des contenus (textes, visuels, vidéos, modèles 3D) est la
          propriété de HOWNER, sauf mention contraire. Les visuels présentés
          sont des renders d’intention, non contractuels.
        </p>
      </LegalBlock>
      <LegalBlock h="Contact">
        <p>
          <a
            href="mailto:contact@howner.fr"
            className="underline underline-offset-2 hover:text-ink"
          >
            contact@howner.fr
          </a>
        </p>
      </LegalBlock>
    </LegalShell>
  );
}
