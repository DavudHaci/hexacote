"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Menu, X, Calculator, Scale } from "lucide-react";

export const SiteHeader: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-40 border-b border-ivory-300/80 bg-ivory-50/95 backdrop-blur-md">
      <div className="tricolore-rule h-1 w-full" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group inline-flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-marine-900 text-emerald-400 shadow-sm transition group-hover:bg-racing-700 group-hover:text-white">
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
              <polyline points="8.5 12.5 11 15 15.5 9.5" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold leading-none tracking-tight text-marine-900">
              Hexa<span className="text-racing-600">Cote</span>
              <span className="text-sm font-semibold text-slate-500">.com</span>
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.11em] text-slate-500">
              Comparateur Indépendant • 18+
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigation éditoriale"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/#classement"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ivory-200/70 hover:text-marine-900"
          >
            Comparatif des Opérateurs Agréés
          </Link>
          <Link
            href="/#simulateurs"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ivory-200/70 hover:text-marine-900"
          >
            <Calculator className="size-3.5 text-racing-600" />
            Simulateurs Pédagogiques
          </Link>
          <Link
            href="/terms-and-conditions"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ivory-200/70 hover:text-marine-900"
          >
            <Scale className="size-3.5 text-racing-600" />
            Méthodologie
          </Link>
          <Link
            href="/safer-gambling"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ivory-200/70 hover:text-marine-900"
          >
            Jeu Responsable
          </Link>
          <Link
            href="/about-us"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ivory-200/70 hover:text-marine-900"
          >
            À Propos
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-racing-600/25 bg-racing-50 px-3 py-1 text-xs font-bold text-racing-700">
            <ShieldCheck className="size-3.5" />
            Opérateurs .fr Agréés
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Menu principal"
          className="inline-flex items-center justify-center rounded-lg border border-ivory-300 bg-white p-2 text-marine-900 lg:hidden"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-ivory-300 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1.5 text-sm font-semibold text-marine-900">
            <Link
              href="/#classement"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              Comparatif des Opérateurs Agréés
            </Link>
            <Link
              href="/#simulateurs"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              Simulateurs Pédagogiques
            </Link>
            <Link
              href="/terms-and-conditions"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              Méthodologie &amp; CGU
            </Link>
            <Link
              href="/safer-gambling"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              Jeu Responsable &amp; Aide (09 74 75 13 13)
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              À Propos &amp; Indépendance
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-ivory-100"
            >
              Contacter la Rédaction
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
