"use client";

import React, { useState } from "react";
import { Calculator, ShieldCheck } from "lucide-react";

export const OddsAndBudgetLab: React.FC = () => {
  // Tool 1: 1N2 Odds & TRJ Margin Calculator
  const [odd1, setOdd1] = useState<string>("2.10");
  const [oddDraw, setOddDraw] = useState<string>("3.35");
  const [odd2, setOdd2] = useState<string>("3.55");

  const c1 = parseFloat(odd1) || 0;
  const cN = parseFloat(oddDraw) || 0;
  const c2 = parseFloat(odd2) || 0;

  const validOdds = c1 > 1 && c2 > 1;
  const p1 = validOdds ? 100 / c1 : 0;
  const pN = validOdds && cN > 1 ? 100 / cN : 0;
  const p2 = validOdds ? 100 / c2 : 0;
  const sumProb = p1 + pN + p2;
  const margin = validOdds ? Math.max(0, sumProb - 100) : 0;
  const realTrj = validOdds && sumProb > 0 ? (100 / sumProb) * 100 : 0;

  // Tool 2: Monthly Recreational Budget Simulator
  const [netIncome, setNetIncome] = useState<string>("2300");
  const [fixedExpenses, setFixedExpenses] = useState<string>("1700");
  const [plannedLimit, setPlannedLimit] = useState<string>("15");

  const incomeVal = Math.max(0, parseFloat(netIncome) || 0);
  const expensesVal = Math.max(0, parseFloat(fixedExpenses) || 0);
  const limitVal = Math.max(0, parseFloat(plannedLimit) || 0);

  const disposable = Math.max(0, incomeVal - expensesVal);
  const prudentCap = Math.round(disposable * 0.03);
  const ratio = disposable > 0 ? (limitVal / disposable) * 100 : 100;

  let riskState: "safe" | "caution" | "alert" = "safe";
  if (disposable <= 0 || ratio > 5) {
    riskState = "alert";
  } else if (ratio > 2.5) {
    riskState = "caution";
  }

  return (
    <section
      id="simulateurs"
      className="border-y border-ivory-300 bg-ivory-200/55 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-racing-700">
            Outils Pédagogiques Gratuits
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-marine-900 sm:text-3xl">
            Mesurer la marge réelle des cotes et encadrer son budget loisir
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Avant toute inscription sur un site agréé ANJ, utilisez nos deux simulateurs exécutés localement dans votre navigateur (aucune donnée enregistrée).
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: TRJ & Bookmaker Margin Calculator */}
          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-ivory-100 px-2.5 py-1 text-xs font-bold text-marine-900">
              <Calculator className="size-3.5 text-racing-600" />
              Laboratoire Mathématique des Cotes
            </div>
            <h3 className="font-serif text-xl font-bold text-marine-900">
              1. Calculateur de Marge Opérateur &amp; TRJ (1N2)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              Entrez les cotes d&apos;un match (mettez 0 sur « Nul » pour du Tennis ou Basket) afin d&apos;observer la probabilité implicite et le taux de redistribution réel.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="odd-1"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Cote Équipe 1
                </label>
                <input
                  id="odd-1"
                  type="number"
                  step="0.05"
                  min="1.01"
                  value={odd1}
                  onChange={(e) => setOdd1(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
              <div>
                <label
                  htmlFor="odd-n"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Cote Nul (ou 0)
                </label>
                <input
                  id="odd-n"
                  type="number"
                  step="0.05"
                  min="0"
                  value={oddDraw}
                  onChange={(e) => setOddDraw(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
              <div>
                <label
                  htmlFor="odd-2"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Cote Équipe 2
                </label>
                <input
                  id="odd-2"
                  type="number"
                  step="0.05"
                  min="1.01"
                  value={odd2}
                  onChange={(e) => setOdd2(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-ivory-200 bg-ivory-50 p-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Probabilité Cote 1
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {validOdds ? `${p1.toFixed(1).replace(".", ",")} %` : "—"}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Marge Bookmaker
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-amber-700">
                    {validOdds ? `${margin.toFixed(2).replace(".", ",")} %` : "—"}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    TRJ du Marché
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-racing-700">
                    {validOdds ? `${realTrj.toFixed(1).replace(".", ",")} %` : "—"}
                  </strong>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                Note réglementaire : la législation française encadre le TRJ global des opérateurs agréés afin de prévenir les mécanismes d&apos;addiction et de blanchiment.
              </p>
            </div>
          </div>

          {/* Card 2: Safe-Play Recreational Budget Simulator */}
          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-racing-50 px-2.5 py-1 text-xs font-bold text-racing-800">
              <ShieldCheck className="size-3.5 text-racing-600" />
              Prévention &amp; Modération Budgétaire
            </div>
            <h3 className="font-serif text-xl font-bold text-marine-900">
              2. Simulateur de Plafond Récréatif Mensuel
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              Vérifiez que votre limite de dépôt mensuelle demeure strictement symbolique au regard de votre reste à vivre disponible.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="net-inc"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Revenus nets (€)
                </label>
                <input
                  id="net-inc"
                  type="number"
                  step="50"
                  min="0"
                  value={netIncome}
                  onChange={(e) => setNetIncome(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
              <div>
                <label
                  htmlFor="fix-exp"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Charges fixes (€)
                </label>
                <input
                  id="fix-exp"
                  type="number"
                  step="50"
                  min="0"
                  value={fixedExpenses}
                  onChange={(e) => setFixedExpenses(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
              <div>
                <label
                  htmlFor="plan-lim"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Budget jeu (€/mois)
                </label>
                <input
                  id="plan-lim"
                  type="number"
                  step="5"
                  min="0"
                  value={plannedLimit}
                  onChange={(e) => setPlannedLimit(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-ivory-200 bg-ivory-50 p-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Reste disponible
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {disposable.toLocaleString("fr-FR")} €
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Repère max. (3 %)
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-racing-700">
                    {prudentCap} €
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Ratio observé
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {disposable > 0 ? `${ratio.toFixed(1).replace(".", ",")} %` : "N/A"}
                  </strong>
                </div>
              </div>

              {riskState === "safe" && (
                <div className="mt-3 rounded-lg bg-racing-50 px-3 py-2 text-xs font-semibold text-racing-800">
                  <strong>Pratique récréative maîtrisée :</strong> Ce montant reste inférieur à 2,5 % de votre budget disponible. Configurez ce plafond dès l&apos;ouverture du compte.
                </div>
              )}
              {riskState === "caution" && (
                <div className="mt-3 rounded-lg bg-amber-100/80 px-3 py-2 text-xs font-semibold text-amber-900">
                  <strong>Prudence conseillée :</strong> Verrouillez un plafond de dépôt hebdomadaire strict sur votre espace joueur agréé ANJ.
                </div>
              )}
              {riskState === "alert" && (
                <div className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-900">
                  <strong>Alerte budgétaire :</strong> Ce montant dépasse le seuil récréatif prudent (&gt; 5 % du disponible). Ne jouez jamais de sommes nécessaires à vos dépenses courantes. Écoute gratuite : <strong>09 74 75 13 13</strong>.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
