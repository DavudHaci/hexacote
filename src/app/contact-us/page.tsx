"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PORTAL_META } from "@/data/bookmakers";
import { Mail, ShieldCheck } from "lucide-react";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Signalement mise à jour offre / licence");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[HexaCote.com] ${topic} — ${name}`);
    const body = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\nObjet : ${topic}\n\nMessage :\n${message}`
    );
    window.location.href = `mailto:${PORTAL_META.publisher.contactEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <article className="space-y-6 rounded-2xl border border-ivory-300 bg-white p-6 shadow-sm sm:p-10">
          <div className="border-b border-ivory-200 pb-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-racing-700">
              Contact Direct Éditeur &amp; Signalement
            </span>
            <h1 className="mt-1 font-serif text-3xl font-bold text-marine-900">
              Contacter HexaCote.com
            </h1>
          </div>

          {/* Direct Email Cards (Audit Section 3 Recommendation) */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-marine-900">
                <Mail className="size-4 text-racing-600" />
                Contact Éditorial Direct
              </div>
              <a
                href={`mailto:${PORTAL_META.publisher.contactEmail}`}
                className="mt-1.5 block font-mono text-sm font-bold text-[#003189] underline"
              >
                {PORTAL_META.publisher.contactEmail}
              </a>
              <p className="mt-1 text-xs text-slate-600">
                Corrections d&apos;offres, vérifications documentaires et questions générales.
              </p>
            </div>

            <div className="rounded-xl border border-ivory-300 bg-ivory-50 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-marine-900">
                <ShieldCheck className="size-4 text-racing-600" />
                Données Personnelles (RGPD)
              </div>
              <a
                href={`mailto:${PORTAL_META.publisher.dpoEmail}`}
                className="mt-1.5 block font-mono text-sm font-bold text-[#003189] underline"
              >
                {PORTAL_META.publisher.dpoEmail}
              </a>
              <p className="mt-1 text-xs text-slate-600">
                Responsable : {PORTAL_META.publisher.entityName} ({PORTAL_META.publisher.address}).
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-ivory-300 border-l-4 border-l-racing-600 bg-ivory-50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
            <strong>Important concernant vos comptes joueurs :</strong> HexaCote.com étant un comparateur indépendant, nous n&apos;avons aucun accès aux dossiers clients, dépôts ou retraits chez Winamax, Betclic, Parions Sport, Unibet, PMU ou bwin. Pour toute réclamation liée à un compte de jeu, contactez le service client de l&apos;opérateur concerné ou le{" "}
            <a
              href="https://mediateurdesjeuxenligne.fr/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#003189] underline"
            >
              Médiateur des Jeux en Ligne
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                Objet de la demande *
              </label>
              <select
                id="c-topic"
                required
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm font-semibold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600"
              >
                <option value="Signalement mise à jour offre / licence">
                  Signaler une évolution d&apos;offre ou de décision d&apos;agrément
                </option>
                <option value="Question conformité éditoriale">
                  Question relative à la conformité éditoriale / publicitaire
                </option>
                <option value="Demande RGPD">
                  Exercice de droits RGPD / Données personnelles
                </option>
                <option value="Partenariat opérateur agréé .fr">
                  Contact partenariat (opérateurs .fr agréés uniquement)
                </option>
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
                value={message}
                onChange={(e) => setMessage(e.target.value)}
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
              Préparer l&apos;envoi vers {PORTAL_META.publisher.contactEmail}
            </button>

            {submitted && (
              <div className="rounded-xl bg-racing-50 p-4 text-xs font-semibold text-racing-800 sm:text-sm">
                Votre messagerie s&apos;est ouverte avec votre message pré-rempli à destination de{" "}
                <strong>{PORTAL_META.publisher.contactEmail}</strong>. Si aucun client mail ne s&apos;ouvre automatiquement, envoyez directement votre courriel à cette adresse.
              </div>
            )}
          </form>
        </article>
      </div>
    </div>
  );
}
