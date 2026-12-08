import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PreventiveBanner } from "@/components/PreventiveBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AgeGateAndCookies } from "@/components/AgeGateAndCookies";
import { PORTAL_META } from "@/data/bookmakers";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(PORTAL_META.fullUrl),
  alternates: {
    canonical: "./",
  },
  title: {
    default: `${PORTAL_META.brand}.com — Comparatif Indépendant d'Opérateurs de Paris Sportifs & Poker (.fr)`,
    template: `%s | ${PORTAL_META.brand}.com`,
  },
  description:
    "Comparateur indépendant des opérateurs de paris sportifs et de poker en ligne agréés en France (.fr). Décisions d'agrément publiques, conditions de bonus et prévention 18+.",
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory-100 font-sans text-marine-900">
        <PreventiveBanner />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <AgeGateAndCookies />
      </body>
    </html>
  );
}
