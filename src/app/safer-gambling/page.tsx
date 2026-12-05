"use client";

import React, { useState } from "react";
import { PhoneCall, ExternalLink, ShieldAlert } from "lucide-react";

const QUESTIONS = [
  "Au cours des 12 derniers mois, avez-vous misé davantage d'argent que ce que votre budget loisir permettait réellement ?",
  "Avez-vous déjà tenté de rejouer rapidement dans le seul objectif de récupérer une perte précédente (« se refaire ») ?",
  "Vos sessions de paris ont-elles déjà engendré du stress, de la culpabilité ou des tensions avec votre entourage ?",
  "Avez-vous déjà minimisé ou caché le temps ou les montants consacrés aux paris sportifs ou au poker ?",
  "Avez-vous ressenti le besoin d'augmenter progressivement vos mises pour éprouver le même intérêt ?",
];

export default function SaferGamblingPage() {
  const [answers, setAnswers] = useState<Record<number, "yes" | "no">>({});
  const [submitted, setSubmitted] = useState(false);

  const yesCount = Object.values(answers).filter((v) => v === "yes").length;
  const allAnswered = Object.keys(answers).length === QUESTIONS.length;

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-2xl bg-marine-900 p-6 text-white shadow-lg sm:p-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Prévention &amp; Protection des Joueurs (+18)
          </span>
          <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
            Jeu Responsable : Préserver le Pari comme un Simple Loisir
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
            Les jeux d&apos;argent ne constituent jamais une solution financière ni un revenu complémentaire. Retrouvez l&apos;ensemble des dispositifs gratuits et anonymes disponibles en France.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-3">
              <PhoneCall className="size-6 text-amber-300" />
              <div>
                <strong className="block text-sm font-bold text-white">
                  Joueurs Info Service — Écoute anonyme 7j/7 (8h à 2h)
                </strong>
                <span className="text-xs text-slate-300">
                  Service public national d&apos;accompagnement des joueurs et de leurs proches
                </span>
              </div>
            </div>
            <a
              href="tel:0974751313"
              className="rounded-xl bg-amber-300 px-4 py-2.5 font-mono text-base font-extrabold text-marine-950"
            >
              09 74 75 13 13
            </a>
          </div>
        </div>

        <article className="mt-8 space-y-8 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-9">
          <section>
            <h2 className="font-serif text-2xl font-bold text-marine-900">
              1. Interdiction absolue aux mineurs (-18 ans)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              En application de l&apos;article L. 320-7 du Code de la sécurité intérieure, toute participation d&apos;un mineur aux jeux d&apos;argent et de hasard est prohibée en France. Tous les opérateurs agréés par l&apos;ANJ procèdent à la vérification systématique d&apos;une pièce d&apos;identité officielle et d&apos;un relevé d&apos;identité bancaire (RIB) au nom du titulaire majeur. Pour sécuriser les équipements familiaux, activez les contrôles parentaux (Apple Temps d&apos;écran, Google Family Link, Qustodio).
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-marine-900">
              2. Auto-évaluation confidentielle en 5 questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Ce test d&apos;orientation s&apos;exécute uniquement sur votre appareil (aucune réponse n&apos;est transmise ni stockée) :
            </p>

            <div className="mt-4 space-y-4 rounded-xl border border-ivory-300 bg-ivory-50 p-5">
              {QUESTIONS.map((q, idx) => (
                <div
                  key={q}
                  className="border-b border-ivory-200 pb-3 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-bold text-marine-900 sm:text-sm">
                    {idx + 1}. {q}
                  </p>
                  <div className="mt-2 flex gap-4 text-xs font-semibold text-slate-700 sm:text-sm">
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name={`q-${idx}`}
                        checked={answers[idx] === "yes"}
                        onChange={() => {
                          setAnswers((prev) => ({ ...prev, [idx]: "yes" }));
                          setSubmitted(false);
                        }}
                      />
                      Oui
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5">
                      <input
                        type="radio"
                        name={`q-${idx}`}
                        checked={answers[idx] === "no"}
                        onChange={() => {
                          setAnswers((prev) => ({ ...prev, [idx]: "no" }));
                          setSubmitted(false);
                        }}
                      />
                      Non
                    </label>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="rounded-xl bg-racing-600 px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-racing-700 sm:text-sm"
              >
                Consulter mon résultat confidentiel
              </button>

              {submitted && !allAnswered && (
                <div className="rounded-lg bg-amber-100 p-3 text-xs font-semibold text-amber-900">
                  Veuillez répondre aux 5 questions pour afficher votre bilan.
                </div>
              )}

              {submitted && allAnswered && (
                <div
                  className={`rounded-xl p-4 text-xs leading-relaxed sm:text-sm ${
                    yesCount === 0
                      ? "bg-racing-50 text-racing-800"
                      : yesCount <= 2
                      ? "bg-amber-100 text-amber-900"
                      : "bg-red-100 text-red-900"
                  }`}
                >
                  {yesCount === 0 && (
                    <p>
                      <strong>Pratique maîtrisée (0/5) :</strong> Aucun signal d&apos;alerte relevé. Maintenez vos plafonds de dépôt actifs et conservez une approche ponctuelle.
                    </p>
                  )}
                  {yesCount >= 1 && yesCount <= 2 && (
                    <p>
                      <strong>Vigilance recommandée ({yesCount}/5) :</strong> Certaines habitudes méritent d&apos;abaisser vos limites hebdomadaires ou d&apos;activer une pause temporaire sur vos comptes agréés. Vous pouvez également réaliser le test officiel complet sur{" "}
                      <a
                        href="https://www.evalujeu.fr/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline"
                      >
                        evalujeu.fr
                      </a>
                      .
                    </p>
                  )}
                  {yesCount >= 3 && (
                    <p>
                      <strong>Risque élevé identifié ({yesCount}/5) :</strong> Nous vous invitons vivement à échanger gratuitement et anonymement avec un conseiller <strong>Joueurs Info Service au 09 74 75 13 13</strong> ou à solliciter une interdiction volontaire de jeux auprès de l&apos;ANJ.
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-marine-900">
              3. Interdiction volontaire de jeux (ANJ) &amp; Organismes officiels
            </h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <a
                href="https://anj.fr/ts/demande-interdiction"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-ivory-300 bg-ivory-50 p-4 transition hover:border-marine-900"
              >
                <div>
                  <div className="flex items-center justify-between font-bold text-marine-900">
                    <span>Interdiction volontaire ANJ</span>
                    <ExternalLink className="size-4 text-racing-600" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Démarche 100 % en ligne bloquant l&apos;accès à tous les sites agréés ANJ, casinos et clubs de jeux en France pour au moins 3 ans.
                  </p>
                </div>
              </a>

              <a
                href="https://sosjoueurs.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-xl border border-ivory-300 bg-ivory-50 p-4 transition hover:border-marine-900"
              >
                <div>
                  <div className="flex items-center justify-between font-bold text-marine-900">
                    <span>Association SOS Joueurs</span>
                    <ExternalLink className="size-4 text-racing-600" />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Soutien psychologique, social et juridique spécialisé gratuit pour les joueurs en difficulté et leurs familles (09 69 39 55 12).
                  </p>
                </div>
              </a>
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-amber-700" />
              <span>
                Ne jouez jamais sur des sites illégaux hors agrément ANJ : ces plateformes n&apos;appliquent pas le fichier national des interdits de jeux et exposent les utilisateurs à l&apos;absence totale de recours en cas de blocage des retraits.
              </span>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
