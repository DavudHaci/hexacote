"use client";

import React, { useState } from "react";
import { PORTAL_META } from "@/data/bookmakers";
import { ShieldAlert, CheckCircle2, Info, ExternalLink, X } from "lucide-react";

export const EditorialHero: React.FC = () => {
  const [disclosureOpen, setDisclosureOpen] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-ivory-300/80 bg-gradient-to-b from-ivory-50 via-ivory-100 to-ivory-100 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[1.38fr_0.62fr]">
          {/* Left Editorial Column */}
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ivory-300 bg-white px-3 py-1 text-xs font-bold text-marine-900 shadow-sm">
                <span>🇫🇷</span> Paris Sportifs &amp; Poker en Ligne (.fr)
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                Données vérifiées le {PORTAL_META.updatedDate}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold leading-[1.13] tracking-tight text-marine-900 sm:text-4xl lg:text-[2.7rem]">
              Comparatif indépendant des opérateurs de{" "}
              <span className="italic text-racing-600">
                paris sportifs &amp; poker en ligne
              </span>{" "}
              agréés en France
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-[17px]">
              HexaCote compare sur base documentaire les décisions d&apos;agrément publiques, la nature exacte des offres de bienvenue (remboursement Cash ou crédits de jeu Freebets non retirables), les conditions de retrait SEPA après validation KYC et les outils de modération destinés aux majeurs (18+).
            </p>

            {/* Google Ads Above-The-Fold Affiliate & Non-Affiliation Disclosure */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-ivory-300 border-l-4 border-l-[#003189] bg-white p-3.5 text-xs leading-relaxed text-slate-600 shadow-sm sm:text-[13px]">
              <Info className="mt-0.5 size-4 shrink-0 text-[#003189]" />
              <div>
                <strong className="font-bold text-marine-900">
                  Indépendance &amp; Transparence Affiliate (art. L. 111-7 C. conso. • 18+) :
                </strong>{" "}
                HexaCote.com est un comparateur privé indépendant (non affilié et non agréé par l&apos;ANJ) présentant un panel non exhaustif de 6 opérateurs titulaires d&apos;un agrément ANJ actif (sur 17 opérateurs agréés en France). Les liens commerciaux (<code>rel=&quot;sponsored&quot;</code>) peuvent générer une commission susceptible d&apos;influer sur la sélection des opérateurs affichés et leur ordre de présentation par défaut, sans jamais modifier les scores documentaires factuels ni référencer d&apos;opérateur non agréé.{" "}
                <button
                  type="button"
                  onClick={() => setDisclosureOpen(true)}
                  className="font-bold text-[#003189] underline underline-offset-2 hover:text-racing-700"
                >
                  Lire notre charte de rémunération
                </button>
                .
              </div>
            </div>
          </div>

          {/* Right Regulatory Verification Card */}
          <aside
            aria-label="Vérification documentaire des agréments"
            className="relative overflow-hidden rounded-2xl bg-marine-900 p-6 text-white shadow-xl"
          >
            <div className="tricolore-rule absolute inset-x-0 top-0 h-1" />
            <h2 className="font-serif text-lg font-bold text-white">
              Vérification des Agréments ANJ
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              HexaCote n&apos;est pas un organisme officiel : chaque fiche renvoie directement vers la décision publique correspondante publiée par le régulateur.
            </p>
            <ul className="mt-4 space-y-3 text-[13px] leading-snug text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Registre officiel :</strong>{" "}
                  décisions d&apos;agrément 2024–2025 consultables sur{" "}
                  <a
                    href="https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-semibold text-amber-300 underline"
                  >
                    anj.fr <ExternalLink className="size-3" />
                  </a>
                  .
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Vérification KYC (18+) :</strong>{" "}
                  tout retrait chez un opérateur agréé requiert la validation préalable de l&apos;identité et du RIB.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Règlements sourcés :</strong>{" "}
                  accès direct aux conditions générales de chaque offre promotionnelle.
                </span>
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-amber-400/30 bg-white/5 p-3 text-xs leading-relaxed text-slate-200">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-300">
                <ShieldAlert className="size-4 shrink-0" />
                Exclusion des Casinos en Ligne
              </div>
              En France, les casinos virtuels (machines à sous, roulette, blackjack, crash games) sont{" "}
              <strong className="text-white">strictement interdits par la loi</strong>. Ce comparateur couvre uniquement les paris sportifs et le poker en ligne sur domaines <code>.fr</code>.
            </div>
          </aside>
        </div>
      </div>

      {/* Modal Charte de Rémunération */}
      {disclosureOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclosure-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-marine-950/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDisclosureOpen(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-ivory-200 pb-3">
              <h3
                id="disclosure-title"
                className="font-serif text-xl font-bold text-marine-900"
              >
                Charte d&apos;Indépendance &amp; Rémunération
              </h3>
              <button
                type="button"
                onClick={() => setDisclosureOpen(false)}
                className="rounded-full bg-ivory-100 p-1.5 text-slate-600 hover:bg-ivory-200"
                aria-label="Fermer"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              <p>
                <strong>HexaCote.com</strong> est un site d&apos;information privé et indépendant réservé aux personnes majeures (+18 ans). HexaCote.com n&apos;est ni un opérateur de jeux, ni un service rattaché à l&apos;Autorité Nationale des Jeux (ANJ).
              </p>
              <p>
                Conformément à l&apos;article L. 111-7 du Code de la consommation et aux règles Google Ads applicables aux agrégateurs, nous signalons que nos liens sortants (<code>rel=&quot;sponsored&quot;</code>) peuvent donner lieu à une commission publicitaire. Cette rémunération peut influer sur la sélection non exhaustive des 6 opérateurs présentés (parmi les 17 opérateurs agréés par l&apos;ANJ) ainsi que sur leur ordre de présentation par défaut, sans jamais altérer le calcul factuel du score documentaire sur 10 points.
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-xs sm:text-sm">
                <li>Seuls des opérateurs détenteurs d&apos;un agrément ANJ actif sur domaine <code>.fr</code> sont référencés.</li>
                <li>Les conditions promotionnelles de référence demeurent toujours celles publiées sur le site officiel de l&apos;opérateur.</li>
                <li>Les jeux d&apos;argent comportent un risque de perte financière et ne constituent jamais un investissement.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
