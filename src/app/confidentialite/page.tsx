import type { Metadata } from "next";
import { LegalShell, LegalBlock } from "@/components/site/LegalShell";

export const metadata: Metadata = {
  title: "Confidentialité — HOWNER · ARKO",
  robots: { index: true, follow: true },
};

export default function Confidentialite() {
  return (
    <LegalShell
      title="Confidentialité"
      intro="Protection des données personnelles (RGPD). Politique complète précisée à la mise en ligne commerciale."
    >
      <LegalBlock h="Données collectées">
        <p>
          Les informations transmises via les formulaires (réservation, liste
          prioritaire, test de terrain) — nom, email, téléphone, adresse de
          parcelle — sont utilisées uniquement pour traiter votre demande.
        </p>
      </LegalBlock>
      <LegalBlock h="Finalité">
        <p>
          Gestion des réservations, prise de contact et organisation de la visio
          avec notre architecte intégrée. Aucune donnée n’est revendue.
        </p>
      </LegalBlock>
      <LegalBlock h="Conservation">
        <p>Durée de conservation limitée au traitement de la demande — à préciser.</p>
      </LegalBlock>
      <LegalBlock h="Vos droits">
        <p>
          Accès, rectification, effacement et opposition. Pour exercer vos
          droits :{" "}
          <a
            href="mailto:contact@howner.fr"
            className="underline underline-offset-2 hover:text-ink"
          >
            contact@howner.fr
          </a>
          .
        </p>
      </LegalBlock>
    </LegalShell>
  );
}
