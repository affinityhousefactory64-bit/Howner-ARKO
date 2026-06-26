import type { Metadata } from "next";
import { LegalShell, LegalBlock } from "@/components/site/LegalShell";

export const metadata: Metadata = {
  title: "Conditions générales — HOWNER · ARKO",
  robots: { index: true, follow: true },
};

export default function Cgv() {
  return (
    <LegalShell
      title="Conditions générales"
      intro="Les CGV et garanties complètes sont remises avant signature. Le présent document en résume les principes."
    >
      <LegalBlock h="Réservation">
        <p>
          La réservation d’un exemplaire numéroté de la Série 01 s’effectue avec
          un acompte de 5 000 €, remboursable et imputé sur le premier appel de
          fonds. La réservation n’emporte pas d’engagement de construction.
        </p>
      </LegalBlock>
      <LegalBlock h="Échéancier">
        <p>
          Le règlement s’échelonne selon un échéancier indicatif de 10 / 30 / 40
          / 20 %. Le détail des appels de fonds est communiqué avant signature.
        </p>
      </LegalBlock>
      <LegalBlock h="Prix">
        <p>
          Les prix sont indiqués TTC, clé en main, hors frais de terrain et hors
          livraison estimée selon la distance. Toute estimation affichée est
          indicative et non contractuelle ; un devis définitif est établi après
          visite.
        </p>
      </LegalBlock>
      <LegalBlock h="Garanties">
        <p>
          Les garanties légales du bâtiment s’appliquent. Les conditions
          détaillées et les garanties sont remises avant signature.
        </p>
      </LegalBlock>
      <LegalBlock h="Suite du parcours">
        <p>
          Après réservation, une visio de 30 minutes avec notre architecte
          intégrée permet de valider le projet.
        </p>
      </LegalBlock>
      <LegalBlock h="Document">
        <p>
          Version de synthèse — les conditions générales de vente complètes sont
          remises et signées avant tout engagement définitif.
        </p>
      </LegalBlock>
    </LegalShell>
  );
}
