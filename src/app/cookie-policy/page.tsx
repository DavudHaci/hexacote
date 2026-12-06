"use client";

import React, { useEffect, useState } from "react";

const COOKIE_STORAGE_KEY = "hexacote_cnil_choice_v1";

export default function CookiePolicyPage() {
  const [currentStatus, setCurrentStatus] = useState<string>("Chargement...");

  const refreshStatus = () => {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!raw) {
        setCurrentStatus("Aucun choix enregistré (bandeau actif)");
        return;
      }
      const parsed = JSON.parse(raw) as { status?: string; updatedAt?: string };
      const map: Record<string, string> = {
        accepted: "Tout accepter (mesure & attribution autorisées)",
        refused: "Tout refuser (aucun traceur non essentiel)",
        essential: "Traceurs techniques essentiels uniquement",
      };
      const label = parsed.status ? map[parsed.status] || parsed.status : "Défini";
      setCurrentStatus(label);
    } catch {
      setCurrentStatus("Stockage local restreint par le navigateur");
    }
  };

  useEffect(() => {
    refreshStatus();
    const onStorage = () => refreshStatus();
    window.addEventListener("storage", onStorage);
    const interval = window.setInterval(refreshStatus, 1000);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.clearInterval(interval);
    };
  }, []);

  const reopenConsent = () => {
    window.dispatchEvent(new Event("hexacote:open-cookies"));
  };

  const resetConsentNow = () => {
    localStorage.removeItem(COOKIE_STORAGE_KEY);
    refreshStatus();
    window.dispatchEvent(new Event("hexacote:open-cookies"));
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Recommandations CNIL &amp; Stockage Local
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Politique de Gestion des Cookies &amp; Traceurs
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Traceurs effectivement utilisés par HexaCote.com
            </h2>
            <p>
              HexaCote.com privilégie une architecture sans cookies tiers intrusifs. Deux clés techniques de stockage navigateur sont utilisées pour le fonctionnement réglementaire du portail :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <code>hexacote_18plus_confirmed_v1</code> (<code>sessionStorage</code>) : mémorise durant la seule session en cours que vous avez attesté avoir 18 ans ou plus. Supprimé dès la fermeture de l&apos;onglet.
              </li>
              <li>
                <code>hexacote_cnil_choice_v1</code> (<code>localStorage</code>) : enregistre votre décision concernant les traceurs (<code>accepted</code>, <code>refused</code> ou <code>essential</code>) afin de respecter votre choix sans réafficher le bandeau à chaque clic.
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Absence d&apos;exécution sans consentement
            </h2>
            <p>
              Tant que votre statut est défini sur <code>refused</code>, <code>essential</code> ou non renseigné, aucun traceur publicitaire ou analytique facultatif n&apos;est activé sur votre navigateur.
            </p>
          </section>

          <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-5">
            <h3 className="text-base font-extrabold text-marine-900">
              État actuel de votre consentement sur ce navigateur
            </h3>
            <p className="mt-1.5 text-xs text-slate-700 sm:text-sm">
              Statut détecté :{" "}
              <strong className="rounded bg-white px-2 py-0.5 font-mono text-marine-900 ring-1 ring-ivory-300">
                {currentStatus}
              </strong>
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={reopenConsent}
                className="rounded-xl bg-racing-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-racing-700 sm:text-sm"
              >
                Modifier mon choix
              </button>
              <button
                type="button"
                onClick={resetConsentNow}
                className="rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-xs font-bold text-marine-900 transition hover:bg-ivory-200 sm:text-sm"
              >
                Réinitialiser mes traceurs
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
