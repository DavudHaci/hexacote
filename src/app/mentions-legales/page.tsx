import React from "react";
import type { Metadata } from "next";
import { PORTAL_META } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Mentions Légales (LCEN)",
  description:
    "Mentions légales conformes à la loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l'Économie Numérique (LCEN).",
};

export default function MentionsLegalesPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Conformité Loi n° 2004-575 (LCEN)
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Mentions Légales
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Identification de l&apos;éditeur (Personne physique)
            </h2>
            <p>
              Conformément aux dispositions de l&apos;article 6-III de la loi n° 2004-575 du 21 juin 2004 pour la Confiance dans l&apos;Économie Numérique (LCEN), le site internet <strong>{PORTAL_META.domain}</strong> est édité à titre individuel par :
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Éditeur responsable :</strong> {PORTAL_META.publisher.entityName}
              </li>
              <li>
                <strong>Statut juridique :</strong> {PORTAL_META.publisher.legalStatus}
              </li>
              <li>
                <strong>Domiciliation / Localisation :</strong> {PORTAL_META.publisher.address}
              </li>
              <li>
                <strong>Directeur de la publication :</strong>{" "}
                {PORTAL_META.publisher.publicationDirector}
              </li>
              <li>
                <strong>Contact électronique :</strong>{" "}
                {PORTAL_META.publisher.contactEmail}
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Hébergement technique
            </h2>
            <p>
              L&apos;hébergement du portail est assuré par{" "}
              <strong>{PORTAL_META.publisher.hostName}</strong>, situé au{" "}
              {PORTAL_META.publisher.hostAddress}.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Nature éditoriale et absence d&apos;activité d&apos;opérateur de jeu
            </h2>
            <p>
              <strong>HexaCote.com n&apos;est pas un opérateur de jeux d&apos;argent et de hasard.</strong>{" "}
              Le site ne propose aucune ouverture de compte joueur, n&apos;encaisse aucune mise financière et ne distribue aucun gain. Il intervient exclusivement comme comparateur d&apos;information référençant des opérateurs dûment agréés en France par l&apos;Autorité Nationale des Jeux (ANJ).
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble des textes analytiques, grilles de notation, outils de simulation et éléments graphiques originaux présents sur HexaCote.com relève du droit d&apos;auteur applicable. Les marques citées appartiennent à leurs propriétaires respectifs titulaires d&apos;un agrément ANJ.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
