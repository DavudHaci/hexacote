import React from "react";
import type { Metadata } from "next";
import { PORTAL_META } from "@/data/bookmakers";

export const metadata: Metadata = {
  title: "Politique de Confidentialité & RGPD",
  description:
    "Informations sur le responsable du traitement, l'absence de collecte nominative automatique, les transferts techniques et vos droits RGPD.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              RGPD (UE 2016/679) &amp; Transparence Technique
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Politique de Confidentialité
            </h1>
          </div>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              1. Identité du Responsable du traitement (Data Controller)
            </h2>
            <p>
              Le responsable du traitement des données susceptibles d&apos;être échangées dans le cadre du site <strong>{PORTAL_META.domain}</strong> est :{" "}
              <strong>{PORTAL_META.publisher.entityName}</strong>, éditeur indépendant domicilié à{" "}
              <strong>{PORTAL_META.publisher.address}</strong>, joignable directement à l&apos;adresse{" "}
              <a
                href={`mailto:${PORTAL_META.publisher.dpoEmail}`}
                className="font-semibold text-[#003189] underline"
              >
                {PORTAL_META.publisher.dpoEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              2. Fonctionnement effectif du site et minimisation des données
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Aucun compte utilisateur :</strong> HexaCote.com ne propose ni espace membre, ni newsletter, ni base de données d&apos;inscrits.
              </li>
              <li>
                <strong>Simulateurs 100 % locaux :</strong> les montants saisis dans le calculateur de cotes, le simulateur d&apos;impact annuel et le questionnaire d&apos;auto-évaluation restent exclusivement dans la mémoire vive de votre navigateur et ne sont jamais transmis à un serveur.
              </li>
              <li>
                <strong>Journaux serveur standards :</strong> comme tout site web, l&apos;hébergeur technique ({PORTAL_META.publisher.hostName}) traite temporairement les métadonnées de connexion HTTP (adresse IP, navigateur, horodatage) à des fins exclusives de sécurité réseau et de prévention des attaques DDoS (intérêt légitime, art. 6.1.f du RGPD).
              </li>
            </ul>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              3. Suivi publicitaire, Google Ads &amp; Liens affiliés
            </h2>
            <p>
              En l&apos;état technique actuel du site, aucun script tiers d&apos;analyse comportementale ou de reciblage publicitaire n&apos;est chargé sans votre accord explicite via notre bandeau de consentement. Dans le cadre de campagnes de recherche Google Ads, toute mesure éventuelle de conversion est subordonnée au respect du choix exprimé par l&apos;utilisateur (mode de consentement européen).
            </p>
            <p>
              Lorsque vous cliquez volontairement vers un opérateur en <code>.fr</code>, le site de destination applique sa propre politique de confidentialité sous le contrôle de la CNIL et de l&apos;ANJ ; HexaCote.com ne reçoit aucune donnée nominative relative à votre inscription chez cet opérateur.
            </p>
          </section>

          <section className="space-y-2 text-sm leading-relaxed text-slate-700">
            <h2 className="font-serif text-xl font-bold text-marine-900">
              4. Transferts internationaux &amp; Droits des utilisateurs
            </h2>
            <p>
              L&apos;éditeur étant établi en Azerbaïdjan et l&apos;infrastructure d&apos;hébergement étant opérée par Vercel Inc. (États-Unis / nœuds CDN européens), les éventuels échanges par courriel direct avec la rédaction ({PORTAL_META.publisher.contactEmail}) sont traités uniquement pour répondre à votre demande puis supprimés sous 12 mois maximum.
            </p>
            <p>
              Vous disposez des droits d&apos;accès, de rectification, d&apos;effacement et d&apos;opposition prévus par le RGPD sur simple demande à{" "}
              <a
                href={`mailto:${PORTAL_META.publisher.dpoEmail}`}
                className="font-semibold text-[#003189] underline"
              >
                {PORTAL_META.publisher.dpoEmail}
              </a>
              , ainsi que du droit de saisir la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="underline">www.cnil.fr</a>).
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
