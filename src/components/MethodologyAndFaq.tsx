"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EDITORIAL_FAQS } from "@/data/bookmakers";
import { Plus } from "lucide-react";

export const MethodologyAndFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const pillars = [
    {
      weight: "Max 3,0 pts / 10",
      title: "Agréments ANJ Sport & Poker",
      desc: "1,5 pt pour un agrément ANJ Paris Sportifs actif + 1,5 pt pour un agrément ANJ Poker actif sur compte unique (vérifié sur anj.fr).",
    },
    {
      weight: "Max 3,0 pts / 10",
      title: "Modalités de l'Offre d'Accueil",
      desc: "3,0 pts remboursement Cash sans rejeu (après KYC) ; 2,5 pts crédits Freebets à rejeu unique ; 2,0 pts bonus libérable par paliers sous 30 jours.",
    },
    {
      weight: "Max 2,0 pts / 10",
      title: "Seuils de Dépôt & Virements SEPA",
      desc: "1,0 pt seuil de dépôt minimum <= 10 € dans les CGU + 1,0 pt virement SEPA instantané documenté (0,5 pt pour SEPA standard 24–72h ouvrées).",
    },
    {
      weight: "Max 2,0 pts / 10",
      title: "Applications & Canaux Support",
      desc: "1,0 pt apps iOS/Android et limites de jeu + 0,5 pt centre d'aide/courriel public + 0,5 pt chat en direct ou assistance téléphonique.",
    },
  ];

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Methodology 4 Pillars */}
        <div id="methodologie" className="mb-14">
          <div className="mb-7 max-w-2xl">
            <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-racing-700">
              Méthodologie Documentaire Transparente
            </span>
            <h2 className="mt-1.5 font-serif text-2xl font-bold text-marine-900 sm:text-3xl">
              Notre grille d&apos;évaluation documentaire sur 10 points
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Nos scores reposent exclusivement sur l&apos;examen des documents publics officiels (décisions ANJ et CGU des opérateurs).{" "}
              <Link
                href="/terms-and-conditions"
                className="font-bold text-[#003189] underline underline-offset-2"
              >
                Consulter le tableau complet des scores vérifiés →
              </Link>
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm"
              >
                <span className="inline-block rounded-full bg-racing-50 px-2.5 py-1 font-mono text-[11px] font-bold text-racing-700">
                  {p.weight}
                </span>
                <h3 className="mt-3 text-base font-extrabold text-marine-900">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div id="faq" className="max-w-4xl">
          <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-racing-700">
            Cadre Légal &amp; Fonctionnement
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-marine-900 sm:text-3xl">
            Questions fréquentes sur la comparaison des opérateurs agréés
          </h2>

          <div className="mt-6 space-y-3">
            {EDITORIAL_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-marine-900 sm:text-base"
                  >
                    <span>{item.question}</span>
                    <Plus
                      className={`size-4 shrink-0 text-racing-600 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`${
                      isOpen ? "block" : "hidden"
                    } border-t border-ivory-200 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm`}
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
