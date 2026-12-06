import React from "react";
import type { Metadata } from "next";
import { BOOKMAKERS } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Conditions d'Utilisation, Barème Factuel & Scores Vérifiés",
  description:
    "Conditions générales d'utilisation d'HexaCote.com, barème documentaire additif sur 10 points, transparence sur le classement affilié (art. L. 111-7) et décisions ANJ.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <article className="space-y-8 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              CGU, Classement &amp; Barème Documentaire Vérifiable
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Conditions Générales d&apos;Utilisation &amp; Justification des Scores
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Périmètre du service et accès réservé aux majeurs (+18 ans)
            </h2>
            <p>
              HexaCote.com est un comparateur documentaire privé, indépendant de tout opérateur de jeu ainsi que de l&apos;Autorité Nationale des Jeux (ANJ). Le site s&apos;adresse exclusivement aux personnes majeures (18 ans révolus) et présente une sélection non exhaustive de 6 opérateurs titulaires d&apos;un agrément actif pour les <strong>paris sportifs en ligne</strong> et le <strong>poker en ligne</strong> sur des domaines en <code>.fr</code> (sur 17 opérateurs agréés en France au registre public de l&apos;ANJ).
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Barème documentaire strictement additif sur 10 points (Sans promesse de gain)
            </h2>
            <p>
              HexaCote.com ne réalise aucun test subjectif non reproductible et ne formule aucune promesse de rentabilité. Chaque score sur 10 est la somme arithmétique exacte de quatre critères factuels vérifiables dans les documents officiels publics au <strong>06/12/2026</strong> :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Critère 1 — Agréments ANJ Sport &amp; Poker (max 3,0 points) :</strong>{" "}
                <code>1,5 pt</code> pour un agrément ANJ Paris Sportifs actif publié sur <code>anj.fr</code> + <code>1,5 pt</code> pour un agrément ANJ Jeux de cercle (Poker) actif accessible depuis un compte joueur unifié.
              </li>
              <li>
                <strong>Critère 2 — Modalités contractuelles de l&apos;offre d&apos;accueil (max 3,0 points) :</strong>{" "}
                <code>3,0 pts</code> pour un remboursement du 1er pari perdant en solde réel (Cash) sans obligation de rejouer le remboursement (après validation KYC, sans fractionnement) ; <code>2,5 pts</code> pour une attribution en crédits de jeu non retirables (Freebets / Feebets / BonusBet / jeton) à rejeu unique ou remboursement Cash fractionné en plusieurs étapes ; <code>2,0 pts</code> pour un bonus à déblocage progressif par paliers de points sous 30 jours.
              </li>
              <li>
                <strong>Critère 3 — Seuils de dépôt &amp; Virements SEPA (max 2,0 points) :</strong>{" "}
                <code>1,0 pt</code> si le dépôt minimum standard fixé aux CGU est inférieur ou égal à 10 € + <code>1,0 pt</code> si le virement SEPA instantané (après validation KYC) est documenté dans l&apos;aide officielle de l&apos;opérateur (<code>0,5 pt</code> pour un virement SEPA standard sous 24h à 72h ouvrées).
              </li>
              <li>
                <strong>Critère 4 — Applications &amp; Canaux d&apos;assistance publics (max 2,0 points) :</strong>{" "}
                <code>1,0 pt</code> pour des applications iOS et Android publiées intégrant le paramétrage des limites de jeu + <code>0,5 pt</code> pour un centre d&apos;aide/formulaire public francophone + <code>0,5 pt</code> supplémentaire lorsqu&apos;un canal direct synchrone (chat en direct étendu ou ligne téléphonique dédiée) est publiquement documenté.
              </li>
            </ul>
          </section>

          {/* Complete Documented Evaluation Results Table */}
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Tableau intégral des preuves ANJ et du calcul des scores (06/12/2026)
            </h2>
            <div className="overflow-x-auto rounded-xl border border-ivory-300">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-ivory-100 text-marine-900">
                  <tr>
                    <th className="p-3 font-extrabold">Opérateur &amp; Titulaire ANJ</th>
                    <th className="p-3 font-extrabold">Licences Sport &amp; Poker Vérifiées</th>
                    <th className="p-3 font-extrabold">Agréments (/3)</th>
                    <th className="p-3 font-extrabold">Offre (/3)</th>
                    <th className="p-3 font-extrabold">SEPA (/2)</th>
                    <th className="p-3 font-extrabold">Support (/2)</th>
                    <th className="p-3 font-extrabold">Total (/10)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200 text-slate-700">
                  {BOOKMAKERS.map((op) => (
                    <tr key={op.id} className="align-top hover:bg-ivory-50">
                      <td className="p-3 font-semibold text-marine-900">
                        {op.name} ({op.domain})
                        <span className="mt-0.5 block text-[11px] font-normal text-slate-500">
                          {op.legalEntity}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-[11px]">
                        <a
                          href={op.anjDecisionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-[#003189] underline"
                        >
                          {op.anjLicenseSport}
                        </a>
                        <a
                          href={op.anjPokerDecisionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 block text-[#003189] underline"
                        >
                          {op.anjLicensePoker}
                        </a>
                      </td>
                      <td className="p-3 font-mono">{op.subScores.agrementsModeration.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.modalitesOffre.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.depotsRetraits.toFixed(1)}</td>
                      <td className="p-3 font-mono">{op.subScores.transparenceSupport.toFixed(1)}</td>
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
              4. Influence de la rémunération affiliée sur la sélection et le classement (Art. L. 111-7 C. conso.)
            </h2>
            <p>
              Conformément aux exigences de transparence du Code de la consommation (article L. 111-7) et aux politiques Google Ads, l&apos;éditeur informe les utilisateurs que HexaCote.com peut percevoir une commission publicitaire lorsqu&apos;un visiteur majeur clique sur un lien identifié <code>rel=&quot;sponsored&quot;</code> et ouvre un compte auprès d&apos;un opérateur agréé. <strong>Ces relations commerciales peuvent influer sur la sélection des 6 opérateurs présentés sur le site ainsi que sur leur ordre de présentation par défaut (notamment entre opérateurs obtenant un score documentaire identique).</strong> En revanche, aucune rémunération ne peut modifier le calcul factuel du score sur 10 ni permettre le référencement d&apos;un site dépourvu d&apos;agrément ANJ actif. L&apos;utilisateur doit systématiquement vérifier le règlement officiel sur le site <code>.fr</code> de l&apos;opérateur avant toute inscription.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
