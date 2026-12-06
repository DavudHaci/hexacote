import React from "react";
import type { Metadata } from "next";
import { PORTAL_META } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales d'HexaCote.com conformes aux exigences de transparence applicables aux services de communication au public en ligne (LCEN art. 6-III).",
};

export default function MentionsLegalesPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Informations Légales Obligatoires (LCEN Art. 6-III)
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Mentions Légales
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Éditeur du site (Personne physique)
            </h2>
            <p>
              À destination du public francophone et conformément aux principes de transparence de la loi française n° 2004-575 du 21 juin 2004 pour la Confiance dans l&apos;Économie Numérique (LCEN), le site <strong>{PORTAL_META.domain}</strong> est édité à titre individuel par :
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Nom et prénom de l&apos;éditeur :</strong>{" "}
                {PORTAL_META.publisher.entityName}
              </li>
              <li>
                <strong>Statut :</strong> {PORTAL_META.publisher.legalStatus}
              </li>
              <li>
                <strong>Localisation de l&apos;éditeur :</strong>{" "}
                {PORTAL_META.publisher.address}
              </li>
              <li>
                <strong>Directeur de la publication :</strong>{" "}
                {PORTAL_META.publisher.publicationDirector}
              </li>
              <li>
                <strong>Courriel de contact direct :</strong>{" "}
                <a
                  href={`mailto:${PORTAL_META.publisher.contactEmail}`}
                  className="font-semibold text-[#003189] underline"
                >
                  {PORTAL_META.publisher.contactEmail}
                </a>
              </li>
              <li>
                <strong>Contact protection des données (RGPD) :</strong>{" "}
                <a
                  href={`mailto:${PORTAL_META.publisher.dpoEmail}`}
                  className="font-semibold text-[#003189] underline"
                >
                  {PORTAL_META.publisher.dpoEmail}
                </a>
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Hébergement technique
            </h2>
            <p>
              Le site <strong>{PORTAL_META.domain}</strong> est hébergé par la société{" "}
              <strong>{PORTAL_META.publisher.hostName}</strong>, dont le siège social est établi au{" "}
              {PORTAL_META.publisher.hostAddress} (site web :{" "}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                https://vercel.com
              </a>
              ).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Indépendance vis-à-vis de l&apos;ANJ et absence d&apos;activité d&apos;opérateur
            </h2>
            <p>
              <strong>HexaCote.com n&apos;est ni un opérateur de jeux d&apos;argent, ni un site affilié ou agréé par l&apos;Autorité Nationale des Jeux (ANJ).</strong>{" "}
              Aucune prise de pari, aucun dépôt de fonds et aucune gestion de compte joueur ne sont effectués sur ce domaine. HexaCote.com agit uniquement en qualité de comparateur d&apos;information commerciale renvoyant vers des sites en <code>.fr</code> titulaires d&apos;un agrément public délivré par l&apos;ANJ.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Propriété intellectuelle &amp; Marques tierces
            </h2>
            <p>
              Les contenus rédactionnels originaux, la structure comparative et les simulateurs arithmétiques d&apos;HexaCote.com sont protégés par le droit d&apos;auteur. Les dénominations commerciales des opérateurs mentionnés à titre informatif appartiennent exclusivement à leurs sociétés titulaires respectives.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
