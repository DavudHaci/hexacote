import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions Générales d'Utilisation (CGU) & Méthodologie",
  description:
    "Conditions d'utilisation du comparateur HexaCote.com, protocole d'audit des opérateurs ANJ et règles de transparence publicitaire.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Cadre Contractuel &amp; Protocole d&apos;Audit
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Conditions Générales d&apos;Utilisation &amp; Méthodologie
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Accès réservé aux personnes majeures (+18 ans)
            </h2>
            <p>
              L&apos;utilisation d&apos;HexaCote.com est strictement réservée aux utilisateurs âgés d&apos;au moins 18 ans révolus, jouissant de leur pleine capacité juridique et résidant sur le territoire français. En naviguant sur ce site, l&apos;utilisateur certifie satisfaire à cette obligation légale.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Protocole de notation objectif sur 10 points
            </h2>
            <p>
              Seuls les opérateurs détenteurs d&apos;une licence active délivrée par l&apos;Autorité Nationale des Jeux (ANJ) pour les paris sportifs (PS), hippiques (PH) ou le poker (PO) sont éligibles à nos comparatifs. Chaque note repose sur 4 axes :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Conformité ANJ &amp; Protection des joueurs (30 %) :</strong> visibilité des plafonds de dépôt, auto-exclusion et vérification KYC.
              </li>
              <li>
                <strong>Niveau des cotes &amp; TRJ observé (30 %) :</strong> relevés comparatifs réguliers sur les compétitions majeures autorisées par l&apos;ANJ.
              </li>
              <li>
                <strong>Lisibilité des offres d&apos;accueil (20 %) :</strong> distinction explicite entre remboursement Cash retirable et crédits de jeu non retirables.
              </li>
              <li>
                <strong>Paiements &amp; Support francophone (20 %) :</strong> seuil minimum de dépôt, gratuité des virements SEPA instantanés et réactivité client.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Transparence sur les liens d&apos;affiliation
            </h2>
            <p>
              HexaCote.com est gratuit pour ses lecteurs. Lorsqu&apos;un utilisateur majeur s&apos;inscrit auprès d&apos;un opérateur agréé via un lien balisé <code>rel=&quot;sponsored&quot;</code>, l&apos;éditeur peut percevoir une commission partenaire. Les offres restent strictement identiques aux conditions publiques officielles des opérateurs.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Clause de limitation de responsabilité
            </h2>
            <p>
              Les conditions commerciales des opérateurs pouvant évoluer sans préavis, seules les conditions générales publiées sur le domaine officiel en <code>.fr</code> de l&apos;opérateur font foi lors de l&apos;inscription. HexaCote.com décline toute responsabilité quant aux pertes pécuniaires liées aux activités de jeu des utilisateurs.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
