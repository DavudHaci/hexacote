"use client";

import React, { useState } from "react";
import { Calculator, AlertTriangle } from "lucide-react";

export const OddsAndBudgetLab: React.FC = () => {
  // Tool 1: Mathematical Implied Probability & Margin Calculator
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
  const theoreticalReturn = validOdds && sumProb > 0 ? (100 / sumProb) * 100 : 0;

  // Tool 2: Annualized Stake Awareness Simulator (No "safe %" claim!)
  const [netIncome, setNetIncome] = useState<string>("2300");
  const [fixedExpenses, setFixedExpenses] = useState<string>("1700");
  const [monthlyStake, setMonthlyStake] = useState<string>("20");

  const incomeVal = Math.max(0, parseFloat(netIncome) || 0);
  const expensesVal = Math.max(0, parseFloat(fixedExpenses) || 0);
  const stakeVal = Math.max(0, parseFloat(monthlyStake) || 0);

  const disposable = Math.max(0, incomeVal - expensesVal);
  const annualCumulativeLossRisk = stakeVal * 12;
  const ratio = disposable > 0 ? (stakeVal / disposable) * 100 : 0;

  return (
    <section
      id="simulateurs"
      className="border-y border-ivory-300 bg-ivory-200/55 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-[0.1em] text-racing-700">
            Simulateurs Mathématiques &amp; Sensibilisation
          </span>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-marine-900 sm:text-3xl">
            Comprendre la marge mathématique des cotes et l&apos;impact cumulé des mises
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Ces deux outils purement arithmétiques s&apos;exécutent localement sur votre navigateur afin d&apos;illustrer le fonctionnement théorique des cotes et le coût annuel cumulé d&apos;une dépense de jeu.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Card 1: Mathematical Odds & Margin Formula */}
          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-ivory-100 px-2.5 py-1 text-xs font-bold text-marine-900">
              <Calculator className="size-3.5 text-racing-600" />
              Formule Arithmétique (1 / Cote)
            </div>
            <h3 className="font-serif text-xl font-bold text-marine-900">
              1. Calculateur de Marge Théorique sur un Marché (1N2)
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              Saisissez les cotes affichées sur une rencontre (indiquez 0 sur « Nul » pour un match à 2 issues) pour visualiser la marge mathématique intégrée aux cotes.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="odd-1"
                  className="mb-1 block text-[11px] font-bold text-slate-600"
                >
                  Cote Issue 1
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
                  Cote Issue 2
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
                    Prob. implicite (1)
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {validOdds ? `${p1.toFixed(1).replace(".", ",")} %` : "—"}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Marge théorique
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-amber-700">
                    {validOdds ? `${margin.toFixed(2).replace(".", ",")} %` : "—"}
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Retour théorique
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-racing-700">
                    {validOdds
                      ? `${theoreticalReturn.toFixed(1).replace(".", ",")} %`
                      : "—"}
                  </strong>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                Rappel légal : en France, le taux de retour aux joueurs (TRJ) global des paris sportifs est encadré par l&apos;article L. 322-9-2 du Code de la sécurité intérieure et le décret n° 2010-624 (plafond réglementaire moyen de 85 %). À long terme, la marge mathématique est structurellement défavorable au parieur.
              </p>
            </div>
          </div>

          {/* Card 2: Annualized Stake Impact Calculator with Mandatory Risk Disclaimer */}
          <div className="rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-lg bg-amber-100/80 px-2.5 py-1 text-xs font-bold text-amber-900">
              <AlertTriangle className="size-3.5 text-amber-700" />
              Sensibilisation à la Perte Potentielle
            </div>
            <h3 className="font-serif text-xl font-bold text-marine-900">
              2. Simulateur d&apos;Impact Annuel des Mises
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
              Visualisez la perte maximale cumulée sur 12 mois que représente une somme mensuelle consacrée aux paris. Toute somme engagée doit être considérée comme potentiellement perdue en totalité.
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
                  Charges &amp; épargne (€)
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
                  Mise mensuelle (€)
                </label>
                <input
                  id="plan-lim"
                  type="number"
                  step="5"
                  min="0"
                  value={monthlyStake}
                  onChange={(e) => setMonthlyStake(e.target.value)}
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 font-mono text-sm font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-ivory-200 bg-ivory-50 p-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Solde hors charges
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {disposable.toLocaleString("fr-FR")} €
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Exposition sur 1 an
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-red-700">
                    {annualCumulativeLossRisk.toLocaleString("fr-FR")} €
                  </strong>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-500">
                    Part du solde
                  </span>
                  <strong className="font-mono text-lg font-extrabold text-marine-900">
                    {disposable > 0 ? `${ratio.toFixed(1).replace(".", ",")} %` : "N/A"}
                  </strong>
                </div>
              </div>

              {disposable <= 0 && stakeVal > 0 && (
                <div className="mt-3 rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-900">
                  <strong>Alerte endettement :</strong> Vos charges égalent ou dépassent vos revenus. Ne jouez jamais à crédit ni avec l&apos;argent destiné à vos besoins essentiels. Aide gratuite : <strong>09 74 75 13 13</strong>.
                </div>
              )}

              <div className="mt-3 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
                <strong>Avertissement important :</strong> Aucun montant consacré aux jeux d&apos;argent ne peut être considéré comme sans risque. Cet outil est uniquement informatif et ne constitue pas une recommandation financière. Pour évaluer vos habitudes de jeu avec un questionnaire clinique officiel, consultez{" "}
                <a
                  href="https://www.evalujeu.fr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline"
                >
                  evalujeu.fr
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
