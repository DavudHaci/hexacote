import React from "react";
import type { Metadata } from "next";
import { BOOKMAKERS } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Conditions d'Utilisation, Méthodologie & Résultats d'Audit",
  description:
    "Conditions générales d'utilisation d'HexaCote.com, méthodologie documentaire pondérée et tableau complet des scores et agréments ANJ vérifiés.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <article className="space-y-8 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              CGU &amp; Grille Documentaire Publique
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Conditions Générales d&apos;Utilisation &amp; Résultats d&apos;Évaluation
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Périmètre du service et accès réservé aux majeurs (+18 ans)
            </h2>
            <p>
              HexaCote.com est un comparateur documentaire privé, indépendant de tout opérateur de jeu ainsi que de l&apos;Autorité Nationale des Jeux (ANJ). Le site s&apos;adresse exclusivement aux personnes majeures (18 ans révolus) et compare uniquement les offres de <strong>paris sportifs en ligne</strong> et de <strong>poker en ligne</strong> autorisées en France sur des noms de domaine en <code>.fr</code>.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Protocole de notation documentaire (Sans promesse de gain)
            </h2>
            <p>
              HexaCote.com ne réalise aucune promesse de rentabilité et ne prétend pas mesurer un taux de retour individuel garanti. Nos scores éditoriaux sur 10 résultent d&apos;une grille documentaire vérifiable fondée sur les textes publics (décisions d&apos;agrément publiées sur <code>anj.fr</code>, règlements promotionnels et conditions générales des opérateurs au <strong>06/12/2026</strong>) :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Conformité &amp; Outils de modération (30 %) :</strong> validité quinquennale des décisions d&apos;agrément ANJ, présence des limites de dépôt/mise et accès à l&apos;auto-exclusion.
              </li>
              <li>
                <strong>Clarté contractuelle des offres de bienvenue (30 %) :</strong> transparence sur la nature du remboursement (solde Cash retirable après validation KYC vs crédits de jeu Freebets/Feebets/BonusBet non retirables), délais d&apos;éligibilité et exclusions.
              </li>
              <li>
                <strong>Seuils de dépôt &amp; Modalités de retrait (20 %) :</strong> niveau du dépôt minimum exigé dans les CGU (5 € ou 10 €), diversité des moyens de paiement et clarté des prérequis KYC avant virement SEPA.
              </li>
              <li>
                <strong>Ergonomie &amp; Canaux d&apos;assistance (20 %) :</strong> disponibilité d&apos;applications mobiles iOS/Android dédiées et canaux publics de contact du service client en français.
              </li>
            </ul>
          </section>

          {/* Complete Documented Evaluation Results Table */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Tableau récapitulatif des évaluations documentaires (Relevé du 06/12/2026)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-ivory-300">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-ivory-100 text-marine-900">
                  <tr>
                    <th className="p-3 font-extrabold">Opérateur &amp; Entité</th>
                    <th className="p-3 font-extrabold">Décision / Licence ANJ</th>
                    <th className="p-3 font-extrabold">Modération (30%)</th>
                    <th className="p-3 font-extrabold">Clarté Bonus (30%)</th>
                    <th className="p-3 font-extrabold">Paiements (20%)</th>
                    <th className="p-3 font-extrabold">Support/App (20%)</th>
                    <th className="p-3 font-extrabold">Score Global</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200 text-slate-700">
                  {BOOKMAKERS.map((op) => (
                    <tr key={op.id} className="hover:bg-ivory-50">
                      <td className="p-3 font-semibold text-marine-900">
                        {op.name}
                        <span className="block text-[11px] font-normal text-slate-500">
                          {op.legalEntity}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-[11px]">
                        <a
                          href={op.anjDecisionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#003189] underline"
                        >
                          {op.anjDecisionRef}
                        </a>
                      </td>
                      <td className="p-3 font-mono">{op.subScores.conformiteAnj.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.clarteBonus.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.paiementsSeuils.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.ergonomieSupport.toFixed(1)}</td>
                      <td className="p-3 font-mono font-extrabold text-racing-700">
                        {op.editorialScore.toFixed(1)} / 10
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Rémunération affiliée &amp; Vérification préalable par l&apos;utilisateur
            </h2>
            <p>
              HexaCote.com peut percevoir une commission publicitaire lorsque vous cliquez sur un lien identifié <code>rel=&quot;sponsored&quot;</code> et ouvrez un compte auprès d&apos;un opérateur agréé. Les offres promotionnelles étant susceptibles d&apos;évoluer en cours d&apos;année sportive, l&apos;utilisateur doit systématiquement consulter le règlement officiel sur le site <code>.fr</code> de l&apos;opérateur avant toute inscription ou dépôt.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
