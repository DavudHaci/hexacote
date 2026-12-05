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
                <span>🇫🇷</span> Périmètre Légal Français Strict
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                Audit actualisé : {PORTAL_META.updatedMonth}
              </span>
            </div>

            <h1 className="font-serif text-3xl font-bold leading-[1.13] tracking-tight text-marine-900 sm:text-4xl lg:text-[2.75rem]">
              Observatoire indépendant des sites de{" "}
              <span className="italic text-racing-600">
                paris sportifs, turf &amp; poker
              </span>{" "}
              agréés par l&apos;ANJ
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-[17px]">
              HexaCote évalue en toute transparence le taux de retour aux joueurs (TRJ), la nature réelle des offres de bienvenue (Cash ou crédits de jeu), la rapidité des virements SEPA et l&apos;efficacité des outils de protection des joueurs majeurs en France.
            </p>

            {/* Google Ads Above-The-Fold Affiliate Disclosure */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-ivory-300 border-l-4 border-l-[#003189] bg-white p-3.5 text-xs leading-relaxed text-slate-600 shadow-sm sm:text-[13px]">
              <Info className="mt-0.5 size-4 shrink-0 text-[#003189]" />
              <div>
                <strong className="font-bold text-marine-900">
                  Transparence publicitaire &amp; Affiliation (+18) :
                </strong>{" "}
                HexaCote.com est un portail d&apos;information indépendant et n&apos;encaisse aucun pari. Nous pouvons percevoir une commission de la part des opérateurs titulaires d&apos;un agrément ANJ référencés ci-dessous, sans frais pour l&apos;utilisateur ni impact sur notre protocole d&apos;audit.{" "}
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

          {/* Right Regulatory Protection Card */}
          <aside
            aria-label="Cadre réglementaire français"
            className="relative overflow-hidden rounded-2xl bg-marine-900 p-6 text-white shadow-xl"
          >
            <div className="tricolore-rule absolute inset-x-0 top-0 h-1" />
            <h2 className="font-serif text-lg font-bold text-white">
              Garanties de Conformité ANJ
            </h2>
            <ul className="mt-4 space-y-3 text-[13px] leading-snug text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Liste blanche officielle :</strong>{" "}
                  chaque numéro de licence est contrôlé sur{" "}
                  <a
                    href="https://anj.fr/offre-de-jeu-et-marche/operateurs-agrees"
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
                  <strong className="text-white">Accès réservé aux 18+ :</strong>{" "}
                  contrôle obligatoire d&apos;identité (KYC) et du fichier national des interdits de jeux.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                <span>
                  <strong className="text-white">Plafonds de modération :</strong>{" "}
                  limites de dépôt et d&apos;auto-exclusion actives dès l&apos;inscription.
                </span>
              </li>
            </ul>

            <div className="mt-5 rounded-xl border border-amber-400/30 bg-white/5 p-3 text-xs leading-relaxed text-slate-200">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-300">
                <ShieldAlert className="size-4 shrink-0" />
                Vigilance Casinos en Ligne
              </div>
              En France, les casinos virtuels (machines à sous, roulette, blackjack, crash games) sont{" "}
              <strong className="text-white">strictement interdits par la loi</strong>. Ne déposez jamais d&apos;argent hors domaine <code>.fr</code> agréé ANJ.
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
                <strong>HexaCote.com</strong> est un comparateur éditorial en accès libre, destiné exclusivement aux personnes majeures (+18 ans) résidant en France.
              </p>
              <p>
                Conformément aux règles Google Ads applicables aux agrégateurs de jeux d&apos;argent et au droit français de la consommation, nous informons nos lecteurs que certains boutons (« Voir l&apos;offre officielle ») intègrent un lien d&apos;affiliation (<code>rel=&quot;sponsored&quot;</code>).
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-xs sm:text-sm">
                <li>Seuls les opérateurs détenteurs d&apos;une licence ANJ active peuvent être référencés.</li>
                <li>Les offres affichées sont strictement identiques à celles proposées en accès direct sur les sites officiels en <code>.fr</code>.</li>
                <li>Les paris comportent un risque financier réel et ne constituent jamais une source de revenus.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
