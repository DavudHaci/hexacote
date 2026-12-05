import React from "react";
import type { Metadata } from "next";
import { PORTAL_META } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Politique de Confidentialité & RGPD",
  description:
    "Protection des données personnelles conforme au Règlement Général sur la Protection des Données (RGPD UE 2016/679) et à la loi Informatique et Libertés.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              RGPD (UE 2016/679) &amp; CNIL
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Politique de Confidentialité
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Principe de minimisation des données
            </h2>
            <p>
              La consultation d&apos;HexaCote.com ainsi que l&apos;utilisation de nos outils interactifs (calculateur de marge TRJ, simulateur de plafond récréatif, test d&apos;auto-évaluation) ne nécessitent aucune création de compte. L&apos;intégralité des calculs s&apos;effectue localement dans le navigateur de l&apos;utilisateur sans transfert vers nos serveurs.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Données transmises via le formulaire de contact
            </h2>
            <p>
              Lorsque vous sollicitez volontairement notre rédaction, seuls votre nom/pseudonyme, votre adresse e-mail et l&apos;objet de votre message sont traités sur la base de votre consentement (art. 6.1.a du RGPD) afin d&apos;apporter une réponse. Ces messages sont supprimés au plus tard 12 mois après traitement.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Absence de partage d&apos;informations personnelles avec les opérateurs
            </h2>
            <p>
              Lorsqu&apos;un visiteur clique sur un lien sortant vers un opérateur agréé ANJ, un identifiant technique anonymisé de provenance permet la comptabilisation éditoriale, sans jamais nous donner accès aux données nominatives ou bancaires renseignées ultérieurement chez l&apos;opérateur.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Exercice de vos droits RGPD
            </h2>
            <p>
              Conformément à la loi Informatique et Libertés modifiée, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement et d&apos;opposition en contactant notre délégué à la protection des données à l&apos;adresse{" "}
              <strong>{PORTAL_META.publisher.dpoEmail}</strong>. Vous disposez également du droit d&apos;introduire une réclamation auprès de la CNIL (www.cnil.fr).
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
