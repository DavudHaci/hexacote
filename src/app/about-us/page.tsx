import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PORTAL_META } from "@/data/bookmakers";
import { ShieldCheck, Scale, FileCheck2 } from "lucide-react";

export const metadata: Metadata = {
  title: "À Propos & Démarche Documentaire",
  description:
    "Présentation de l'éditeur indépendant d'HexaCote.com, de sa méthode de vérification documentaire et de sa charte de transparence.",
};

export default function AboutUsPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-8 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Transparence &amp; Indépendance Éditoriale
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              À Propos d&apos;HexaCote.com
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            Édité à titre individuel et indépendant par{" "}
            <strong>{PORTAL_META.publisher.entityName}</strong> (
            {PORTAL_META.publisher.address}), <strong>HexaCote.com</strong> a pour objectif de centraliser de manière lisible les informations publiques relatives aux opérateurs de <strong>paris sportifs</strong> et de <strong>poker en ligne</strong> titulaires d&apos;un agrément en France. HexaCote.com n&apos;est affilié ni à l&apos;Autorité Nationale des Jeux (ANJ), ni à aucun groupe d&apos;opérateurs.
          </p>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <ShieldCheck className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                Périmètre .fr Exclusif
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Seuls des sites en <code>.fr</code> disposant d&apos;un agrément ANJ actif pour les paris sportifs ou le poker figurent dans nos tableaux. Les casinos en ligne sont exclus.
              </p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <FileCheck2 className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                Vérification sur Sources Publiques
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Chaque fiche cite le numéro de décision publique publiée sur{" "}
                <code>anj.fr</code> ainsi que le lien direct vers le règlement officiel de l&apos;offre de bienvenue.
              </p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <Scale className="size-6 text-racing-600" />
              <h2 className="mt-2.5 text-sm font-extrabold text-marine-900">
                Information Sans Promesse
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Aucune promesse de gain financier n&apos;est formulée : nos outils rappellent systématiquement la marge mathématique et le risque de perte.
              </p>
            </div>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              Méthode de travail et transparence financière
            </h2>
            <p>
              Les comparatifs publiés sur HexaCote.com reposent sur une revue documentaire périodique des conditions générales d&apos;utilisation (CGU), des règlements promotionnels publics et du registre officiel des opérateurs agréés (dernière révision complète : <strong>{PORTAL_META.updatedDate}</strong>, détail disponible sur notre page{" "}
              <Link
                href="/terms-and-conditions"
                className="font-bold text-[#003189] underline"
              >
                Méthodologie &amp; Scores
              </Link>
              ).
            </p>
            <p>
              HexaCote.com ne vend aucun abonnement ni pronostic payant. Conformément à l&apos;article L. 111-7 du Code de la consommation, nous précisons que ce comparatif porte sur un panel non exhaustif de 6 opérateurs titulaires d&apos;un agrément ANJ actif (sur les 17 opérateurs agréés en France). Le site peut percevoir une commission d&apos;affiliation lorsqu&apos;un visiteur majeur (+18) ouvre un compte via un lien identifié <code>rel=&quot;sponsored&quot;</code> ; l&apos;existence de ces partenariats commerciaux peut influer sur la sélection des opérateurs comparés et leur ordre de présentation par défaut, sans jamais modifier l&apos;application arithmétique de notre barème documentaire sur 10 points. Pour toute correction documentaire, écrivez directement à{" "}
              <a
                href={`mailto:${PORTAL_META.publisher.contactEmail}`}
                className="font-bold text-[#003189] underline"
              >
                {PORTAL_META.publisher.contactEmail}
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
