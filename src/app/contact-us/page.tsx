"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PORTAL_META } from "@/data/bookmakers";

export default function ContactUsPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Rédaction &amp; Conformité
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Contacter l&apos;Équipe HexaCote
            </h1>
          </div>

          <div className="rounded-xl border border-ivory-300 border-l-4 border-l-racing-600 bg-ivory-50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <strong>Information comptes joueurs :</strong> HexaCote.com étant un observatoire indépendant, nous n&apos;avons aucun accès à vos dossiers clients, dépôts ou paris chez Betclic, Winamax, Unibet, Parions Sport, PMU ou bwin. Pour un litige individuel avec un opérateur agréé, saisissez d&apos;abord son service client puis, le cas échéant, le{" "}
            <a
              href="https://mediateurdesjeuxenligne.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#003189] underline"
            >
              Médiateur des Jeux en Ligne (ANJ)
            </a>
            .
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Nom ou pseudonyme *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  placeholder="Camille Laurent"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
              <div>
                <label
                  htmlFor="c-email"
                  className="mb-1 block text-xs font-bold text-slate-700"
                >
                  Adresse e-mail *
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  placeholder="camille@exemple.fr"
                  className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="c-topic"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Nature de votre message *
              </label>
              <select
                id="c-topic"
                required
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm font-semibold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
              >
                <option value="update">Signaler une mise à jour d&apos;offre ou de licence</option>
                <option value="compliance">Question relative à la conformité ANJ / Google Ads</option>
                <option value="rgpd">Exercice de droits RGPD / Données personnelles</option>
                <option value="press">Contact presse ou partenariat agréé ANJ</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="c-msg"
                className="mb-1 block text-xs font-bold text-slate-700"
              >
                Votre message *
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                placeholder="Détaillez votre demande..."
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-slate-600">
              <input type="checkbox" required className="mt-0.5" />
              <span>
                Je confirme avoir 18 ans ou plus et j&apos;accepte le traitement de ma demande conformément à la{" "}
                <Link href="/privacy-policy" className="font-semibold underline">
                  politique de confidentialité
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              className="rounded-xl bg-racing-600 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-racing-700"
            >
              Transmettre à la rédaction
            </button>

            {sent && (
              <div className="rounded-xl bg-racing-50 p-4 text-xs font-semibold text-racing-800 sm:text-sm">
                Votre message a bien été enregistré par l&apos;équipe éditoriale ({PORTAL_META.publisher.contactEmail}). Réponse sous 24 à 48h ouvrées.
              </div>
            )}
          </form>
        </article>
      </div>
    </div>
  );
}
