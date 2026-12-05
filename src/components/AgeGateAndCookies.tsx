"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const COOKIE_STORAGE_KEY = "hexacote_cnil_choice_v1";
const AGE_STORAGE_KEY = "hexacote_18plus_confirmed_v1";

export const AgeGateAndCookies: React.FC = () => {
  const [showAgeModal, setShowAgeModal] = useState(false);
  const [underageBlocked, setUnderageBlocked] = useState(false);
  const [showCookieBar, setShowCookieBar] = useState(false);

  useEffect(() => {
    const ageVerified = sessionStorage.getItem(AGE_STORAGE_KEY);
    if (!ageVerified) {
      setShowAgeModal(true);
    }

    const cookieSaved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (!cookieSaved) {
      setShowCookieBar(true);
    }

    const handleReopenCookies = () => setShowCookieBar(true);
    window.addEventListener("hexacote:open-cookies", handleReopenCookies);
    return () => {
      window.removeEventListener("hexacote:open-cookies", handleReopenCookies);
    };
  }, []);

  const confirmAdult = () => {
    sessionStorage.setItem(AGE_STORAGE_KEY, "true");
    setShowAgeModal(false);
  };

  const saveCookiePreference = (status: "accepted" | "refused" | "essential") => {
    localStorage.setItem(
      COOKIE_STORAGE_KEY,
      JSON.stringify({ status, updatedAt: new Date().toISOString() })
    );
    setShowCookieBar(false);
  };

  return (
    <>
      {/* 18+ Age Verification Gate */}
      {showAgeModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="age-gate-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-marine-950/85 p-4 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-2xl border border-ivory-300 bg-white p-6 text-center shadow-2xl sm:p-7">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#d52b1e] text-lg font-black text-white shadow-md">
              18+
            </div>
            <h2
              id="age-gate-title"
              className="font-serif text-2xl font-bold text-marine-900"
            >
              Accès réservé aux personnes majeures
            </h2>
            {!underageBlocked ? (
              <>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Ce comparateur présente des informations relatives aux opérateurs de paris en ligne agréés par l&apos;ANJ en France, strictement interdits aux moins de 18 ans.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={confirmAdult}
                    className="rounded-xl bg-racing-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-racing-700"
                  >
                    J&apos;ai 18 ans ou plus
                  </button>
                  <button
                    type="button"
                    onClick={() => setUnderageBlocked(true)}
                    className="rounded-xl border border-ivory-300 bg-ivory-100 px-4 py-3 text-sm font-bold text-marine-900 transition hover:bg-ivory-200"
                  >
                    J&apos;ai moins de 18 ans
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                <strong>Accès refusé :</strong> Conformément à la législation française (art. L. 320-7 du Code de la sécurité intérieure), l&apos;accès aux contenus liés aux jeux d&apos;argent est interdit aux mineurs.
              </div>
            )}
          </div>
        </div>
      )}

      {/* CNIL-Compliant Cookie Banner (Equal prominence Accept / Refuse) */}
      {showCookieBar && !showAgeModal && (
        <div
          role="dialog"
          aria-label="Préférences relatives aux cookies (CNIL)"
          className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-2xl border border-ivory-300 bg-white p-5 shadow-2xl"
        >
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-marine-900 sm:text-base">
                Gestion de vos traceurs (Conformité RGPD &amp; CNIL)
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                HexaCote.com dépose des traceurs techniques indispensables et, sous réserve de votre accord, des cookies de mesure d&apos;audience anonyme et d&apos;attribution partenaire. Le refus est aussi simple que l&apos;acceptation.{" "}
                <Link
                  href="/cookie-policy"
                  className="font-semibold text-[#003189] underline"
                >
                  En savoir plus
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => saveCookiePreference("refused")}
                className="rounded-lg bg-marine-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-marine-800"
              >
                Continuer sans accepter (Tout refuser)
              </button>
              <button
                type="button"
                onClick={() => saveCookiePreference("accepted")}
                className="rounded-lg bg-marine-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-marine-800"
              >
                Tout accepter
              </button>
              <button
                type="button"
                onClick={() => saveCookiePreference("essential")}
                className="rounded-lg border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-xs font-bold text-marine-900 transition hover:bg-ivory-200"
              >
                Essentiels uniquement
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
