"use client";

import React from "react";
import Link from "next/link";
import { PORTAL_META } from "@/data/bookmakers";

export const SiteFooter: React.FC = () => {
  const openCookieManager = () => {
    window.dispatchEvent(new Event("hexacote:open-cookies"));
  };

  return (
    <footer className="border-t border-slate-800 bg-marine-950 py-12 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-[1.35fr_1fr_1fr]">
          {/* Col 1: Brand & Publisher Identity */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-racing-600 font-serif text-base font-bold text-white">
                HC
              </div>
              <span className="font-serif text-xl font-bold text-white">
                Hexa<span className="text-emerald-400">Cote</span>.com
              </span>
            </Link>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              Observatoire et comparateur éditorial indépendant dédié exclusivement aux opérateurs de paris sportifs, paris hippiques et poker en ligne titulaires d&apos;un agrément délivré par l&apos;Autorité Nationale des Jeux (ANJ) en France.
            </p>
            <p className="mt-3 text-[11px] text-slate-400">
              Édité par {PORTAL_META.publisher.entityName} ({PORTAL_META.publisher.legalStatus}) •{" "}
              {PORTAL_META.publisher.address}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              Rubriques Éditoriales
            </h4>
            <ul className="mt-3 space-y-2 text-xs font-semibold sm:text-sm">
              <li>
                <Link href="/#classement" className="hover:text-white">
                  Comparateur Opérateurs ANJ
                </Link>
              </li>
              <li>
                <Link href="/#simulateurs" className="hover:text-white">
                  Calculateur TRJ &amp; Budget Loisir
                </Link>
              </li>
              <li>
                <Link href="/#methodologie" className="hover:text-white">
                  Protocole de Notation
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-white">
                  À Propos &amp; Indépendance
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-white">
                  Contact &amp; Signalement
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & RGPD */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
              Conformité Légale &amp; RGPD
            </h4>
            <ul className="mt-3 space-y-2 text-xs font-semibold sm:text-sm">
              <li>
                <Link href="/safer-gambling" className="hover:text-white">
                  Jeu Responsable &amp; Prévention
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="hover:text-white">
                  Mentions Légales (LCEN)
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white">
                  Conditions d&apos;Utilisation (CGU)
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Politique de Confidentialité
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="hover:text-white">
                  Politique des Cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieManager}
                  className="text-left text-amber-300 underline underline-offset-2 hover:text-white"
                >
                  Gérer mes préférences cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Official French Regulatory Logos Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-slate-800 py-5">
          <a
            href="https://anj.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Autorité Nationale des Jeux (ANJ)"
            className="flex h-12 items-center rounded-xl bg-white px-3.5 shadow-sm transition hover:opacity-90"
          >
            <img
              src="/compliance/anj.webp"
              alt="ANJ - Autorité Nationale des Jeux"
              className="h-8 w-auto max-w-[125px] object-contain"
            />
          </a>

          <a
            href="https://www.joueurs-info-service.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Joueurs Info Service"
            className="flex h-12 items-center rounded-xl bg-white px-3.5 shadow-sm transition hover:opacity-90"
          >
            <img
              src="/compliance/joueurs-info-service.png"
              alt="Joueurs Info Service"
              className="h-7 w-auto max-w-[130px] object-contain"
            />
          </a>

          <a
            href="https://www.evalujeu.fr/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Evalujeu - Auto-évaluation"
            className="flex h-12 items-center rounded-xl bg-white px-3.5 shadow-sm transition hover:opacity-90"
          >
            <img
              src="/compliance/evalujeu.png"
              alt="Evalujeu"
              className="h-7 w-auto max-w-[130px] object-contain"
            />
          </a>

          <div className="ml-auto flex items-center gap-2.5">
            <span className="inline-flex size-10 items-center justify-center rounded-full border-2 border-[#d52b1e] bg-[#d52b1e]/15 text-xs font-black text-white">
              18+
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Strictement interdit aux mineurs
            </span>
          </div>
        </div>

        {/* Mandatory French Health Warning & Google Ads Aggregator Disclaimer */}
        <div className="mt-5 space-y-3 text-xs leading-relaxed text-slate-400">
          <p className="font-semibold text-amber-200">
            « LES JEUX D&apos;ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D&apos;ARGENT, CONFLITS FAMILIAUX, ADDICTION… RETROUVEZ NOS CONSEILS SUR{" "}
            <a
              href={PORTAL_META.helplineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              JOUEURS-INFO-SERVICE.FR
            </a>{" "}
            ({PORTAL_META.helplinePhone} - APPEL NON SURTAXÉ). »
          </p>

          <p>
            <strong className="text-slate-200">
              Déclaration d&apos;indépendance et d&apos;affiliation (Google Ads Compliance) :
            </strong>{" "}
            HexaCote.com n&apos;est pas un opérateur de jeux en ligne, n&apos;accepte aucun dépôt et ne réalise aucune prise de pari. Tous les liens sortants mènent exclusivement vers des sites en <code>.fr</code> titulaires d&apos;un agrément ANJ en cours de validité. Une commission partenaire peut être perçue lors d&apos;une inscription via nos liens, sans coût additionnel pour l&apos;utilisateur. Ne misez jamais d&apos;argent que vous ne pouvez pas vous permettre de perdre.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTAL_META.domain} — Tous droits réservés.
          </p>
          <p>
            Interdiction volontaire de jeux sur{" "}
            <a
              href="https://anj.fr/ts/demande-interdiction"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-slate-300"
            >
              anj.fr
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
