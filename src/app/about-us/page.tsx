import React from "react";
import type { Metadata } from "next";
import { PORTAL_META } from "@/data/bookmakers";
import { ShieldCheck, Scale, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos de l'Observatoire HexaCote",
  description:
    "Découvrez la mission éditoriale, les engagements de conformité ANJ et la démarche indépendante derrière HexaCote.com.",
};

export default function AboutUsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-8 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Charte Éditoriale &amp; Éthique
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              À Propos d&apos;HexaCote.com
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Édité de manière indépendante par{" "}
            <strong>{PORTAL_META.publisher.entityName}</strong> ({PORTAL_META.publisher.address}),{" "}
            <strong>HexaCote.com</strong> est né d&apos;un constat simple : face à la multiplication des offres promotionnelles complexes et à la prolifération de plateformes offshore illégales ciblant les internautes francophones, les parieurs majeurs manquaient d&apos;un repère factuel, sobre et rigoureusement aligné sur le cadre de l&apos;<strong>Autorité Nationale des Jeux (ANJ)</strong>.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <ShieldCheck className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                 Tolérance Zéro Hors-ANJ
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Aucun casino en ligne non autorisé ni bookmaker étranger sans licence française en <code>.fr</code> n&apos;est accepté sur nos pages.
              </p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <Scale className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                Communication Mesurée
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Respect intégral des lignes directrices ANJ : aucune promesse de gain facile, aucun ciblage des mineurs, rappel constant des risques.
              </p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <Users className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                Tests en Conditions Réelles
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Nos analystes vérifient périodiquement les délais de virement SEPA, le TRJ des cotes et la clarté des contrats d&apos;accueil.
              </p>
            </div>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              Indépendance financière &amp; modèle affilié
            </h2>
            <p>
              HexaCote.com ne vend aucun abonnement, aucun « pronostic VIP » payant et ne gère aucune mise. Le financement de nos serveurs et de notre veille juridique repose sur des accords d&apos;affiliation conclus uniquement avec des opérateurs autorisés par l&apos;État français. Cette transparence garantit un accès 100 % gratuit à nos comparateurs et simulateurs de prévention.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
