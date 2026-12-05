import React from "react";
import { PORTAL_META } from "@/data/bookmakers";

export const PreventiveBanner: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Message réglementaire de prévention ANJ"
      className="sticky top-0 z-50 border-b-2 border-amber-400 bg-marine-950 px-3 py-2 text-white shadow-sm"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2.5 text-center">
        <span
          title="Strictement interdit aux moins de 18 ans"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#d52b1e] px-2 py-0.5 text-[11px] font-black tracking-wide text-white"
        >
          -18
        </span>
        <p className="text-[11px] font-semibold leading-snug tracking-wide text-slate-100 sm:text-xs">
          LES JEUX D&apos;ARGENT ET DE HASARD PEUVENT ÊTRE DANGEREUX : PERTES D&apos;ARGENT, CONFLITS FAMILIAUX, ADDICTION… RETROUVEZ NOS CONSEILS SUR{" "}
          <a
            href={PORTAL_META.helplineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-extrabold text-amber-300 underline underline-offset-2 hover:text-white"
          >
            JOUEURS-INFO-SERVICE.FR
          </a>{" "}
          (
          <a
            href="tel:0974751313"
            className="font-extrabold text-amber-300 underline underline-offset-2 hover:text-white"
          >
            {PORTAL_META.helplinePhone}
          </a>{" "}
          - APPEL NON SURTAXÉ)
        </p>
      </div>
    </div>
  );
};
