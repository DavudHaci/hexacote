import React from "react";
import { EditorialHero } from "@/components/EditorialHero";
import { ComparatorBoard } from "@/components/ComparatorBoard";
import { OddsAndBudgetLab } from "@/components/OddsAndBudgetLab";
import { MethodologyAndFaq } from "@/components/MethodologyAndFaq";
import { EDITORIAL_FAQS, PORTAL_META } from "@/data/bookmakers";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: `${PORTAL_META.brand}.com`,
        url: PORTAL_META.fullUrl,
        inLanguage: "fr-FR",
        description: PORTAL_META.tagline,
      },
      {
        "@type": "FAQPage",
        mainEntity: EDITORIAL_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EditorialHero />
      <ComparatorBoard />
      <OddsAndBudgetLab />
      <MethodologyAndFaq />
    </>
  );
}
