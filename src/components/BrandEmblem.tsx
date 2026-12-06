import React from "react";

interface BrandEmblemProps {
  id: string;
  name: string;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({ id, name }) => {
  switch (id) {
    case "betclic":
      return (
        <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-[#d51920] px-3 shadow-inner ring-1 ring-black/5">
          <span className="font-sans text-xl font-black italic tracking-tight text-white">
            betclic
          </span>
        </div>
      );
    case "winamax":
      return (
        <div className="flex h-16 w-28 shrink-0 flex-col items-center justify-center rounded-xl bg-[#18181c] px-3 shadow-inner ring-1 ring-black/10">
          <span className="font-serif text-xl font-black italic leading-none text-[#e30613]">
            W
          </span>
          <span className="mt-1 text-[11px] font-black tracking-[0.16em] text-white">
            WINAMAX
          </span>
        </div>
      );
    case "unibet":
      return (
        <div className="flex h-16 w-28 shrink-0 flex-col items-center justify-center rounded-xl bg-[#147b45] px-3 shadow-inner ring-1 ring-black/5">
          <span className="text-base font-black tracking-wider text-white">
            UNIBET
          </span>
          <span className="mt-0.5 flex gap-1">
            <span className="size-1.5 rounded-full bg-[#7be895]" />
            <span className="size-1.5 rounded-full bg-white" />
            <span className="size-1.5 rounded-full bg-[#7be895]" />
          </span>
        </div>
      );
    case "pokerstars":
      return (
        <div className="flex h-16 w-28 shrink-0 flex-col items-center justify-center rounded-xl bg-[#141416] px-2.5 text-center shadow-inner ring-1 ring-black/10">
          <span className="text-[11px] font-black uppercase leading-tight tracking-wider text-white">
            POKER<span className="text-[#d71920]">STARS</span>
          </span>
          <span className="mt-1 rounded bg-[#d71920]/20 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest text-[#ff6b6b]">
            SPORTS &amp; POKER
          </span>
        </div>
      );
    case "pmu":
      return (
        <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-[#096a42] px-3 shadow-inner ring-1 ring-black/5">
          <span className="text-lg font-black tracking-tight text-white">
            PMU<span className="text-[#a3e635]">.FR</span>
          </span>
        </div>
      );
    case "bwin":
      return (
        <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-[#111318] px-3 shadow-inner ring-1 ring-black/10">
          <span className="text-xl font-black tracking-tight text-white">
            b<span className="text-[#ffcb05]">win</span>
          </span>
        </div>
      );
    default:
      return (
        <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-xl bg-marine-900 px-3 text-xs font-extrabold uppercase text-white">
          {name}
        </div>
      );
  }
};
