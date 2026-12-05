"use client";

import React from "react";

export default function CookiePolicyPage() {
  const reopenConsent = () => {
    window.dispatchEvent(new Event("hexacote:open-cookies"));
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Délibérations CNIL France
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Politique de Gestion des Cookies
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Qu&apos;est-ce qu&apos;un traceur ou cookie ?
            </h2>
            <p>
              Un cookie ou stockage local est un petit enregistrement déposé sur votre terminal lors de la visite d&apos;un site afin de mémoriser vos préférences techniques (comme votre confirmation d&apos;âge 18+ ou votre choix RGPD).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Catégories utilisées sur HexaCote.com
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Traceurs strictement nécessaires (exemptés de consentement) :</strong> sauvegarde de votre choix d&apos;acceptation ou de refus des cookies (conservation maximale : 6 mois) et vérification de majorité durant la session.
              </li>
              <li>
                <strong>Mesure d&apos;audience &amp; Attribution affiliée (soumis à votre accord) :</strong> analyse agrégée de la fréquentation des pages et paramètres de redirection vers les sites agréés ANJ.
              </li>
            </ul>
          </section>

          <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-5">
            <h3 className="text-base font-extrabold text-marine-900">
              Modifier mon choix de consentement maintenant
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Conformément aux exigences de la CNIL, vous pouvez retirer ou modifier votre accord à tout moment en un clic :
            </p>
            <button
              type="button"
              onClick={reopenConsent}
              className="mt-3 rounded-xl bg-racing-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-racing-700 sm:text-sm"
            >
              Ouvrir le gestionnaire de cookies
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
