"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BOOKMAKERS, BookmakerItem } from "@/data/bookmakers";
import { BrandEmblem } from "@/components/BrandEmblem";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Columns3,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from "lucide-react";

type FilterCategory = "all" | "sport" | "poker" | "cash" | "sepainstant";
type SortOption = "rank" | "score" | "alpha";

export const ComparatorBoard: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [sortBy, setSortBy] = useState<SortOption>("rank");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    winamax: true,
  });
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const visibleOperators = useMemo(() => {
    const filtered = BOOKMAKERS.filter((item) => {
      if (filter === "all") return true;
      if (filter === "cash")
        return item.refundType === "REMBOURSEMENT CASH (APRÈS KYC)";
      if (filter === "sepainstant") return item.sepaInstantSupported;
      return item.verticals.includes(filter);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "score")
        return b.editorialScore - a.editorialScore || a.rank - b.rank;
      if (sortBy === "alpha") return a.name.localeCompare(b.name, "fr");
      return a.rank - b.rank;
    });
  }, [filter, sortBy]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedItems: BookmakerItem[] = useMemo(
    () => BOOKMAKERS.filter((b) => compareIds.includes(b.id)),
    [compareIds]
  );

  const filterButtons: { key: FilterCategory; label: string }[] = [
    { key: "all", label: `Panel sélectionné (${BOOKMAKERS.length})` },
    { key: "sport", label: "Paris Sportifs (.fr)" },
    { key: "poker", label: "Poker en Ligne (.fr)" },
    { key: "cash", label: "Remboursement Cash (après KYC)" },
    { key: "sepainstant", label: "SEPA Instantané (après KYC)" },
  ];

  return (
    <section id="classement" className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Filter & Sort Bar */}
        <div className="mb-4 flex flex-col justify-between gap-4 rounded-2xl border border-ivory-300 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {filterButtons.map((btn) => {
              const active = filter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFilter(btn.key)}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-[13px] ${
                    active
                      ? "bg-marine-900 text-white shadow-sm"
                      : "border border-ivory-300 bg-ivory-50 text-slate-700 hover:border-marine-900 hover:text-marine-900"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 self-end lg:self-auto">
            <label
              htmlFor="sort-bookmakers"
              className="text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Trier par :
            </label>
            <select
              id="sort-bookmakers"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-xl border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-bold text-marine-900 focus:outline-none focus:ring-2 focus:ring-racing-600 sm:text-[13px]"
            >
              <option value="rank">Ordre de présentation (partenaires)</option>
              <option value="score">Score documentaire (/10)</option>
              <option value="alpha">Ordre alphabétique (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Mandatory Ranking & Selection Transparency Notice (Art. L. 111-7 Code de la consommation) */}
        <div className="mb-5 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-xs leading-relaxed text-slate-600">
          <strong className="text-marine-900">
            Information sur le classement :
          </strong>{" "}
          Panel non exhaustif de {visibleOperators.length} opérateur
          {visibleOperators.length > 1 ? "s" : ""} agréé
          {visibleOperators.length > 1 ? "s" : ""} ANJ (sur 17 opérateurs agréés en France). La rémunération affiliée peut influer sur la sélection et l&apos;ordre de présentation par défaut (notamment à score égal), mais les{" "}
          <Link
            href="/terms-and-conditions"
            className="font-bold text-[#003189] underline"
          >
            scores documentaires (/10)
          </Link>{" "}
          reposent uniquement sur notre barème factuel public et ne garantissent aucun gain.
        </div>

        {/* Cards List */}
        <div className="space-y-5">
          {visibleOperators.map((op, index) => {
            const isTopFeatured =
              index === 0 && filter === "all" && sortBy === "rank";
            const isExpanded = Boolean(expandedIds[op.id]);
            const isCompared = compareIds.includes(op.id);

            return (
              <article
                key={op.id}
                className={`overflow-hidden rounded-2xl bg-white transition hover:shadow-md ${
                  isTopFeatured
                    ? "border-2 border-racing-600 shadow-md"
                    : "border border-ivory-300 shadow-sm"
                }`}
              >
                {/* Top Ribbon with Direct Official ANJ Decision Links */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2 text-xs font-bold ${
                    isTopFeatured
                      ? "border-racing-600/20 bg-racing-50 text-racing-800"
                      : "border-ivory-200 bg-ivory-50 text-slate-700"
                  }`}
                >
                  <span>
                    {op.ribbon} •{" "}
                    <span className="font-normal text-slate-600">
                      Titulaire ANJ : {op.legalEntity}
                    </span>
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={op.anjDecisionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#003189] underline hover:text-racing-700"
                    >
                      {op.anjDecisionRef}
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                </div>

                {/* Main 4-Column Row */}
                <div className="grid items-center gap-5 p-5 lg:grid-cols-[245px_1.3fr_0.95fr_215px] lg:p-6">
                  {/* Col 1: Brand & Legal Entity */}
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold ${
                        isTopFeatured
                          ? "bg-racing-600 text-white"
                          : "bg-ivory-200 text-marine-900"
                      }`}
                    >
                      #{index + 1}
                    </span>
                    <BrandEmblem id={op.id} name={op.name} />
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-extrabold text-marine-900">
                        {op.name}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-500">
                        {op.domain}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {op.verticalLabels.map((v) => (
                          <span
                            key={v}
                            className="rounded bg-ivory-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700"
                          >
                            {v}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Col 2: Welcome Offer + Direct Official Terms Link */}
                  <div className="border-t border-ivory-200 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide ${
                          op.refundType === "REMBOURSEMENT CASH (APRÈS KYC)"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {op.refundType}
                      </span>
                    </div>
                    <p className="font-serif text-xl font-bold leading-snug text-marine-900">
                      {op.offerTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {op.offerSubtext}
                    </p>
                    <a
                      href={op.termsUrl}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#003189] underline underline-offset-2 hover:text-racing-700"
                    >
                      <FileText className="size-3.5" />
                      Consulter le règlement officiel de l&apos;offre ({op.domain})
                      <ExternalLink className="size-3" />
                    </a>
                  </div>

                  {/* Col 3: Documented Score & Verifiable Conditions */}
                  <div className="border-t border-ivory-200 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div className="mb-2.5 flex items-baseline justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                          Score Documentaire
                        </span>
                        <span className="font-mono text-2xl font-extrabold text-marine-900">
                          {op.editorialScore.toFixed(1).replace(".", ",")}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          {" "}
                          / 10
                        </span>
                      </div>
                      <span className="rounded bg-ivory-100 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                        Vérifié {op.auditDate}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-ivory-100 px-2.5 py-1.5">
                        <span className="block text-[10px] font-bold uppercase text-slate-500">
                          Dépôt Min. CGU
                        </span>
                        <strong className="font-mono text-xs text-marine-900">
                          {op.minDepositEur} €
                        </strong>
                      </div>
                      <div className="rounded-lg bg-ivory-100 px-2.5 py-1.5">
                        <span className="block text-[10px] font-bold uppercase text-slate-500">
                          Applications
                        </span>
                        <strong className="text-[11px] font-bold text-marine-900">
                          {op.publicAppNote}
                        </strong>
                      </div>
                      <div className="col-span-2 rounded-lg bg-ivory-100 px-2.5 py-1.5">
                        <span className="block text-[10px] font-bold uppercase text-slate-500">
                          Modalités de Retrait
                        </span>
                        <strong className="text-[11px] font-semibold leading-tight text-marine-900">
                          {op.payoutInfo}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {/* Col 4: Regulated Outbound CTA */}
                  <div className="flex flex-col gap-2 border-t border-ivory-200 pt-4 text-center lg:border-t-0 lg:pt-0">
                    <a
                      href={op.affiliateUrl}
                      target="_blank"
                      rel="sponsored nofollow noopener"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-racing-600 px-4 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-racing-700"
                    >
                      Visiter {op.name}
                      <ArrowUpRight className="size-4" />
                    </a>

                    <p className="text-[11px] leading-tight text-slate-500">
                      18+ • Lien affilié • Offre soumise aux CGU sur {op.domain}
                    </p>

                    <div className="mt-1 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleExpanded(op.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 transition hover:border-marine-900 hover:text-marine-900"
                      >
                        Preuves ANJ
                        {isExpanded ? (
                          <ChevronUp className="size-3.5" />
                        ) : (
                          <ChevronDown className="size-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(op.id)}
                        className={`inline-flex items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                          isCompared
                            ? "border-marine-900 bg-marine-900 text-white"
                            : "border-ivory-300 bg-ivory-50 text-slate-700 hover:border-marine-900 hover:text-marine-900"
                        }`}
                      >
                        {isCompared ? (
                          <>
                            <Check className="size-3" /> Comparé
                          </>
                        ) : (
                          "+ Comparer"
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable Technical Dossier (Always in DOM for full Crawler & Policy Transparency) */}
                <div
                  className={`${
                    isExpanded ? "block" : "hidden"
                  } border-t border-ivory-200 bg-ivory-50/80 px-5 py-5 lg:px-6`}
                >
                  <div className="grid gap-6 md:grid-cols-3">
                    {/* Objective Additive Sub-scores */}
                    <div>
                      <h4 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-marine-900">
                        Calcul Factuel du Score ({op.editorialScore.toFixed(1).replace(".", ",")} / 10)
                      </h4>
                      <div className="space-y-2.5 text-xs">
                        {[
                          {
                            label: "Agréments ANJ PS + PO",
                            val: op.subScores.agrementsModeration,
                            max: 3,
                          },
                          {
                            label: "Modalités Offre d'Accueil",
                            val: op.subScores.modalitesOffre,
                            max: 3,
                          },
                          {
                            label: "Dépôt Min. & Virement SEPA",
                            val: op.subScores.depotsRetraits,
                            max: 2,
                          },
                          {
                            label: "Apps & Canaux Support",
                            val: op.subScores.transparenceSupport,
                            max: 2,
                          },
                        ].map((row) => (
                          <div key={row.label}>
                            <div className="mb-1 flex justify-between font-semibold text-slate-700">
                              <span>{row.label}</span>
                              <span className="font-mono font-bold text-marine-900">
                                {row.val.toFixed(1).replace(".", ",")} / {row.max}
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-ivory-200">
                              <div
                                className="h-full rounded-full bg-racing-600"
                                style={{ width: `${(row.val / row.max) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-600">
                        {op.scoreJustification}
                      </p>
                    </div>

                    {/* Strengths & Watchouts */}
                    <div>
                      <h4 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-marine-900">
                        Éléments Vérifiés &amp; Conditions Restrictives
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-700">
                        {op.strengths.map((s) => (
                          <li key={s} className="flex items-start gap-1.5">
                            <span className="font-extrabold text-racing-600">+</span>
                            <span>{s}</span>
                          </li>
                        ))}
                        {op.watchouts.map((w) => (
                          <li key={w} className="flex items-start gap-1.5 text-slate-600">
                            <span className="font-extrabold text-red-600">!</span>
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Verified Payments & Both Official ANJ Licenses */}
                    <div>
                      <h4 className="mb-2.5 text-xs font-extrabold uppercase tracking-wider text-marine-900">
                        Moyens de Paiement &amp; Décisions ANJ
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {op.payments.map((pay) => (
                          <span
                            key={pay}
                            className="rounded-md border border-ivory-300 bg-white px-2 py-1 text-[11px] font-semibold text-marine-900"
                          >
                            {pay}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-racing-600/20 bg-racing-50 p-2.5 text-[11px] leading-relaxed text-racing-800">
                        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-racing-600" />
                        <div>
                          <strong>Titulaire :</strong> {op.legalEntity}
                          <br />
                          <strong>Sport :</strong>{" "}
                          <a
                            href={op.anjDecisionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline"
                          >
                            {op.anjLicenseSport}
                          </a>
                          <br />
                          <strong>Poker :</strong>{" "}
                          <a
                            href={op.anjPokerDecisionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline"
                          >
                            {op.anjLicensePoker}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-dashed border-ivory-300 pt-3 text-[11px] leading-relaxed text-slate-500">
                    {op.legalNotice} Note importante sur les retraits : les délais de virement dépendent systématiquement de la validation préalable des pièces justificatives (KYC), du moyen de paiement employé et des délais interbancaires propres à chaque banque.
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Floating Compare Pill */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-marine-900 px-5 py-2.5 text-white shadow-2xl">
          <Columns3 className="size-4 text-emerald-400" />
          <span className="text-xs font-bold sm:text-sm">
            {compareIds.length}/3 opérateur{compareIds.length > 1 ? "s" : ""}
          </span>
          <button
            type="button"
            onClick={() => setCompareModalOpen(true)}
            className="rounded-full bg-emerald-400 px-3.5 py-1.5 text-xs font-extrabold text-marine-950 transition hover:bg-emerald-300"
          >
            Comparer face-à-face
          </button>
          <button
            type="button"
            onClick={() => setCompareIds([])}
            className="text-xs text-slate-300 underline hover:text-white"
          >
            Vider
          </button>
        </div>
      )}

      {/* Side-by-Side Compare Modal */}
      {compareModalOpen && comparedItems.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-marine-950/75 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCompareModalOpen(false);
          }}
        >
          <div className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-ivory-200 pb-3">
              <h3
                id="compare-modal-heading"
                className="font-serif text-xl font-bold text-marine-900"
              >
                Comparatif Documentaire Face-à-Face
              </h3>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                className="rounded-full bg-ivory-100 p-1.5 text-slate-700 hover:bg-ivory-200"
                aria-label="Fermer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-ivory-300 bg-ivory-50">
                    <th className="p-3 font-extrabold text-marine-900">Critère</th>
                    {comparedItems.map((op) => (
                      <th key={op.id} className="p-3 font-extrabold text-marine-900">
                        {op.name}
                        <span className="block font-mono text-[10px] font-normal text-slate-500">
                          {op.legalEntity} ({op.domain})
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-200">
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Score Documentaire
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 font-mono font-extrabold text-marine-900">
                        {op.editorialScore.toFixed(1).replace(".", ",")} / 10
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Type d&apos;Offre
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 font-semibold text-slate-800">
                        {op.refundType}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Offre Bienvenue (+18)
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 text-slate-700">
                        {op.offerTitle}
                        <a
                          href={op.termsUrl}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="mt-1 block text-[11px] font-semibold text-[#003189] underline"
                        >
                          Règlement officiel ↗
                        </a>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Dépôt Minimum CGU
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 font-mono">
                        {op.minDepositEur} €
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Modalités de Retrait
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 text-xs text-slate-700">
                        {op.payoutInfo}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Agréments ANJ Actifs
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3 font-mono text-[11px] text-slate-600">
                        <div>{op.anjLicenseSport}</div>
                        <div className="mt-0.5">{op.anjLicensePoker}</div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="bg-ivory-50/60 p-3 font-bold text-slate-700">
                      Site Officiel
                    </th>
                    {comparedItems.map((op) => (
                      <td key={op.id} className="p-3">
                        <a
                          href={op.affiliateUrl}
                          target="_blank"
                          rel="sponsored nofollow noopener"
                          className="inline-flex items-center gap-1 rounded-lg bg-racing-600 px-3 py-2 text-xs font-bold text-white hover:bg-racing-700"
                        >
                          Visiter {op.name} <ArrowUpRight className="size-3.5" />
                        </a>
                        <span className="mt-1 block text-[10px] text-slate-500">
                          18+ • Lien affilié • Voir CGU
                        </span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
