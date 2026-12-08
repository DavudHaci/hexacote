"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const COOKIE_STORAGE_KEY = "hexacote_cnil_choice_v1";

export const AgeGateAndCookies: React.FC = () => {
  const [showCookieBar, setShowCookieBar] = useState(false);

  useEffect(() => {
    try {
      const cookieSaved = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!cookieSaved) {
        setShowCookieBar(true);
      }
    } catch {
      // Ignore storage access restrictions in headless/privacy environments
    }

    const handleReopenCookies = () => setShowCookieBar(true);
    window.addEventListener("hexacote:open-cookies", handleReopenCookies);
    return () => {
      window.removeEventListener("hexacote:open-cookies", handleReopenCookies);
    };
  }, []);

  const saveCookiePreference = (status: "accepted" | "refused" | "essential") => {
    try {
      localStorage.setItem(
        COOKIE_STORAGE_KEY,
        JSON.stringify({ status, updatedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage write errors
    }
    setShowCookieBar(false);
  };

  if (!showCookieBar) return null;

  return (
    <aside
      aria-label="Préférences relatives aux cookies (CNIL)"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-ivory-300 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
        <p className="text-[11px] leading-snug text-slate-700 sm:text-xs">
          <strong className="font-bold text-marine-900">Cookies (CNIL) :</strong>{" "}
          Traceurs techniques essentiels uniquement par défaut ; mesure d&apos;audience soumise à accord.{" "}
          <Link
            href="/cookie-policy"
            className="font-semibold text-[#003189] underline"
          >
            Détails
          </Link>
        </p>
        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => saveCookiePreference("refused")}
            className="rounded-lg bg-marine-900 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-marine-800"
          >
            Tout refuser
          </button>
          <button
            type="button"
            onClick={() => saveCookiePreference("accepted")}
            className="rounded-lg bg-marine-900 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-marine-800"
          >
            Tout accepter
          </button>
          <button
            type="button"
            onClick={() => saveCookiePreference("essential")}
            className="rounded-lg border border-ivory-300 bg-ivory-100 px-2.5 py-1.5 text-[11px] font-bold text-marine-900 transition hover:bg-ivory-200"
          >
            Essentiels
          </button>
        </div>
      </div>
    </aside>
  );
};
