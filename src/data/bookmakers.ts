export type VerticalType = "sport" | "poker";

export interface BookmakerItem {
  id: string;
  rank: number;
  name: string;
  legalEntity: string;
  domain: string;
  ribbon: string;
  anjLicense: string;
  anjDecisionRef: string;
  anjDecisionUrl: string;
  verticals: VerticalType[];
  verticalLabels: string[];
  editorialScore: number;
  offerTitle: string;
  offerSubtext: string;
  refundType:
    | "REMBOURSEMENT CASH (APRÈS KYC)"
    | "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)";
  minDepositEur: number;
  payoutInfo: string;
  sepaInstantSupported: boolean;
  publicAppNote: string;
  affiliateUrl: string;
  termsUrl: string;
  payments: string[];
  strengths: string[];
  watchouts: string[];
  subScores: {
    conformiteAnj: number;
    clarteBonus: number;
    paiementsSeuils: number;
    ergonomieSupport: number;
  };
  auditDate: string;
  legalNotice: string;
}

export const PORTAL_META = {
  brand: "HexaCote",
  domain: "hexacote.com",
  fullUrl: "https://hexacote.com",
  tagline:
    "Comparateur Indépendant d'Opérateurs de Paris Sportifs & Poker en Ligne",
  updatedDate: "6 décembre 2026",
  helplineUrl: "https://www.joueurs-info-service.fr/",
  helplineDisplay: "joueurs-info-service.fr",
  helplinePhone: "09 74 75 13 13",
  publisher: {
    entityName: "Huseyn Aliyev",
    legalStatus: "Éditeur personne physique (Activité éditoriale indépendante)",
    address: "Xirdalan, Azerbaïdjan",
    publicationDirector: "Huseyn Aliyev",
    contactEmail: "contact@hexacote.com",
    dpoEmail: "dpo@hexacote.com",
    hostName: "Vercel Inc.",
    hostAddress: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  },
};

export const BOOKMAKERS: BookmakerItem[] = [
  {
    id: "winamax",
    rank: 1,
    name: "Winamax",
    legalEntity: "Winamax SA",
    domain: "winamax.fr",
    ribbon: "1er Pari Perdant Remboursé en Cash • Sport & Poker",
    anjLicense:
      "N° 0003-PS-2024-05-14-AGR-02 (Sport) & N° 0003-PO-2025-09-08-AGR-03 (Poker)",
    anjDecisionRef: "Décisions ANJ n° 2024-107 & n° 2025-124",
    anjDecisionUrl: "https://www.anj.fr/node/3056",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.4,
    offerTitle: "1er pari sportif perdant remboursé en CASH jusqu'à 100 €*",
    offerSubtext:
      "Remboursement en argent réel dans la limite du 1er dépôt (1er pari placé sous 30 jours, hors Cashout et paris système).",
    refundType: "REMBOURSEMENT CASH (APRÈS KYC)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (instantané disponible après validation KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.winamax.fr/paris-sportifs",
    termsUrl: "https://www.winamax.fr/paris-sportifs-offre-bienvenue",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "Google Pay",
      "PayPal",
      "Skrill",
      "Neteller",
      "Virement SEPA",
    ],
    strengths: [
      "Remboursement du 1er pari éligible perdant en solde réel (retirable une fois le compte KYC validé)",
      "Double agrément ANJ couvrant les paris sportifs et le poker en ligne sur un compte unique",
      "Règlement promotionnel public détaillant clairement les exclusions (Cashout, grilles, systèmes)",
    ],
    watchouts: [
      "Tout retrait (gains ou remboursement cash) exige la validation préalable d'une pièce d'identité et d'un justificatif",
      "Le premier pari éligible doit impérativement être engagé dans les 30 jours suivant le premier dépôt",
    ],
    subScores: {
      conformiteAnj: 9.6,
      clarteBonus: 9.5,
      paiementsSeuils: 9.3,
      ergonomieSupport: 9.2,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Offre réservée aux personnes majeures (18+) n'ayant jamais déposé sur winamax.fr (une offre par joueur, foyer, IP ou compte bancaire). Retrait soumis à validation documentaire KYC. Consultez le règlement complet sur winamax.fr.",
  },
  {
    id: "betclic",
    rank: 2,
    name: "Betclic",
    legalEntity: "Betclic Enterprises Limited",
    domain: "betclic.fr",
    ribbon: "Interface Mobile Fluide • Paris Sportifs & Poker",
    anjLicense: "N° 0011-PS-2025-09-08-AGR-03 (Paris Sportifs) & Poker",
    anjDecisionRef: "Décision ANJ n° 2025-148 du 24 juillet 2025",
    anjDecisionUrl: "https://anj.fr/node/3613",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.3,
    offerTitle: "1er pari perdant remboursé jusqu'à 100 € en Feebets*",
    offerSubtext:
      "Attribution en crédits de jeu non retirables (seul le gain net issu du rejeu des Feebets est encaissable).",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (instantané selon banque éligible & KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.betclic.fr/",
    termsUrl: "https://www.betclic.fr/conditions-generales",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Skrill",
      "Virement Bancaire",
    ],
    strengths: [
      "Agrément de paris sportifs renouvelé pour 5 ans par l'ANJ à compter de septembre 2025",
      "Ergonomie mobile lisible avec paramétrage immédiat des limites hebdomadaires de dépôt et de mise",
      "Service client joignable par messagerie instantanée (8h–minuit) et courriel (support@betclic.fr)",
    ],
    watchouts: [
      "Les Feebets sont des crédits de jeu non retirables : la mise en Feebet n'est pas restituée dans le gain",
      "Certains moyens de paiement prépayés peuvent être exclus de l'éligibilité à l'offre d'accueil selon les CGU",
    ],
    subScores: {
      conformiteAnj: 9.6,
      clarteBonus: 9.0,
      paiementsSeuils: 9.3,
      ergonomieSupport: 9.4,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*18+ uniquement. Nouveaux inscrits sur betclic.fr. Remboursement en crédits de jeu non retirables (Feebets) dans la limite fixée par l'offre en cours. Retraits soumis à vérification KYC et délais bancaires. Voir CGU sur betclic.fr.",
  },
  {
    id: "parions-sport",
    rank: 3,
    name: "Parions Sport en Ligne",
    legalEntity: "FDJ Online Betting and Gaming France (OBGF)",
    domain: "enligne.parionssport.fdj.fr",
    ribbon: "Opéré par FDJ OBGF • Seuil de Dépôt dès 5 €",
    anjLicense: "N° 0064-PS-2025-01-23-AGR-00 (Paris Sportifs) & Poker",
    anjDecisionRef: "Décisions ANJ n° 2025-024 & n° 2025-026 du 23/01/2025",
    anjDecisionUrl: "https://www.anj.fr/node/3325",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.2,
    offerTitle: "Offre de bienvenue jusqu'à 100 € en crédits de jeu*",
    offerSubtext:
      "Crédits promotionnels non retirables soumis aux conditions d'éligibilité et de délai publiées sur le site officiel.",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 5,
    payoutInfo: "Virement SEPA après validation du compte joueur (KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.enligne.parionssport.fdj.fr/",
    termsUrl:
      "https://www.enligne.parionssport.fdj.fr/infos/reglements-et-conditions",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Virement Bancaire SEPA",
    ],
    strengths: [
      "Exploité par la filiale dédiée FDJ Online Betting and Gaming France (agréments ANJ délivrés en janvier 2025)",
      "Seuil minimum de dépôt fixé à 5 € permettant d'encadrer strictement de petits budgets récréatifs",
      "Outils complets d'auto-modération et service d'assistance téléphonique non surtaxé",
    ],
    watchouts: [
      "Bonus versé en crédits de jeu non encaissables directement (seul le bénéfice net d'un pari gagnant est retirable)",
      "Vérification complète d'identité et d'IBAN obligatoire pour débloquer les virements sortants",
    ],
    subScores: {
      conformiteAnj: 9.7,
      clarteBonus: 9.0,
      paiementsSeuils: 9.4,
      ergonomieSupport: 8.9,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Offre réservée aux personnes majeures (18+) pour une première ouverture de compte sur enligne.parionssport.fdj.fr. Crédits de jeu non retirables, valables selon la durée précisée au règlement officiel sur enligne.parionssport.fdj.fr.",
  },
  {
    id: "unibet",
    rank: 4,
    name: "Unibet",
    legalEntity: "SPS Betting France Limited (Groupe FDJ OBGF)",
    domain: "unibet.fr",
    ribbon: "Catalogue Sport & Poker Agréé • BonusBet",
    anjLicense:
      "N° 0007-PS-2025-07-09-AGR-03 (Sport) & N° 0007-PO-2025-07-09-AGR-03 (Poker)",
    anjDecisionRef: "Décisions ANJ n° 2025-128 & n° 2025-130 du 17/06/2025",
    anjDecisionUrl: "https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.1,
    offerTitle: "1er pari sportif perdant remboursé jusqu'à 100 € en BonusBet*",
    offerSubtext:
      "Versement en BonusBet non retirables (éligibilité distincte possible sur l'univers Poker sous 60 jours).",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (délai variable selon banque et statut KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.unibet.fr/sport",
    termsUrl: "https://www.unibet.fr/promotions",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Skrill",
      "Virement Bancaire",
    ],
    strengths: [
      "Agréments ANJ Paris Sportifs et Poker renouvelés en juin 2025 pour une durée de cinq ans",
      "Portefeuille commun permettant de gérer ses limites de jeu sur le Sport et le Poker",
      "Centre d'aide détaillé (aide.unibet.fr) expliquant le fonctionnement des BonusBet",
    ],
    watchouts: [
      "Les BonusBet ne sont pas retirables en espèces (seul le gain net au-delà de la mise gratuite est crédité en solde réel)",
      "Délai de traitement documentaire KYC pouvant différer le premier retrait bancaire",
    ],
    subScores: {
      conformiteAnj: 9.5,
      clarteBonus: 8.9,
      paiementsSeuils: 9.0,
      ergonomieSupport: 9.0,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Interdit aux moins de 18 ans. Offre nouveaux clients sur unibet.fr soumise aux conditions d'éligibilité, de dépôt et de délai (60 jours) consultables sur unibet.fr/promotions.",
  },
  {
    id: "pmu",
    rank: 5,
    name: "PMU Sport & Poker",
    legalEntity: "GIE Pari Mutuel Urbain (PMU)",
    domain: "pmu.fr",
    ribbon: "Opérateur Historique Agréé • Offre Sport ou Poker",
    anjLicense:
      "N° 0002-PS-2025-09-08-AGR-03 (Sport) & N° 0002-PO-2025-09-08-AGR-03 (Poker)",
    anjDecisionRef: "Décision ANJ n° 2025-125 du 17 juin 2025",
    anjDecisionUrl: "https://anj.fr/node/3537",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 8.9,
    offerTitle: "Offre de bienvenue Paris Sportifs jusqu'à 100 €*",
    offerSubtext:
      "Modalités de remboursement (tranches et validation du compte sous 30 jours) détaillées sur pmu.fr/sport.",
    refundType: "REMBOURSEMENT CASH (APRÈS KYC)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA standard (24h à 72h ouvrées après KYC)",
    sepaInstantSupported: false,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.pmu.fr/sport/",
    termsUrl: "https://www.pmu.fr/sport/bonus-paris-sportifs/",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Neosurf",
      "Virement SEPA",
    ],
    strengths: [
      "Agrément de paris sportifs renouvelé par décision ANJ n° 2025-125 jusqu'en septembre 2030",
      "Conditions contractuelles explicites concernant le fractionnement éventuel du remboursement à la validation KYC",
      "Dispositifs rigoureux d'accompagnement et de prévention du jeu excessif",
    ],
    watchouts: [
      "Une seule offre de bienvenue sélectionnable à l'ouverture du compte (non cumulable entre univers)",
      "Délais de virement bancaire standard dépendant des jours ouvrés interbancaires",
    ],
    subScores: {
      conformiteAnj: 9.6,
      clarteBonus: 8.9,
      paiementsSeuils: 8.6,
      ergonomieSupport: 8.7,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Réservé aux majeurs (+18) pour toute première ouverture de compte sur pmu.fr. L'offre Paris Sportifs est soumise à la confirmation définitive du compte joueur (pièces justificatives validées dans les délais requis). Voir règlement sur pmu.fr/sport/bonus-paris-sportifs/.",
  },
  {
    id: "bwin",
    rank: 6,
    name: "bwin France",
    legalEntity: "B.E.S. SAS",
    domain: "bwin.fr",
    ribbon: "Paris Sportifs en Direct & Poker Agréé",
    anjLicense: "N° 0001-PS-2025-09-08-AGR-03 (Paris Sportifs) & Poker",
    anjDecisionRef: "Décision ANJ n° 2025-146 du 24 juillet 2025",
    anjDecisionUrl: "https://www.anj.fr/offre-de-jeu-et-marche/operateurs-agrees",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 8.7,
    offerTitle: "Jusqu'à 100 € en jeton de pari gratuit (1er pari perdant)*",
    offerSubtext:
      "Attribution sous forme de jeton de pari non retirable soumis aux conditions d'éligibilité de bwin.fr.",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA standard (24h à 72h ouvrées après KYC)",
    sepaInstantSupported: false,
    publicAppNote: "iOS & Android vérifiées",
    affiliateUrl: "https://www.bwin.fr/",
    termsUrl: "https://www.bwin.fr/fr/engage/lan/pm/sports/general-terms",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Skrill",
      "Virement SEPA",
    ],
    strengths: [
      "Exploité en France par la société B.E.S. SAS sous agrément ANJ renouvelé en juillet 2025",
      "Interface claire pour le suivi des rencontres sportives et l'accès conjoint au poker en ligne",
      "Paramétrage accessible des limites de dépôt, de mise et d'auto-exclusion temporaire",
    ],
    watchouts: [
      "Jeton de pari non encaissable directement (seul le gain net éventuel est versé en argent réel)",
      "Délai de traitement des retraits soumis à la vérification préalable des documents KYC",
    ],
    subScores: {
      conformiteAnj: 9.4,
      clarteBonus: 8.6,
      paiementsSeuils: 8.5,
      ergonomieSupport: 8.5,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*18+ uniquement. Nouveaux inscrits sur bwin.fr. Jeton de pari gratuit non retirable soumis à durée de validité et restrictions de marché précisées dans les conditions générales sur bwin.fr.",
  },
];

export const EDITORIAL_FAQS = [
  {
    question:
      "HexaCote.com est-il affilié à l'Autorité Nationale des Jeux (ANJ) ?",
    answer:
      "Non. HexaCote.com est un comparateur privé totalement indépendant et n'est ni affilié, ni mandaté, ni agréé par l'Autorité Nationale des Jeux (ANJ). Nous consultons le registre public officiel (anj.fr) afin de référencer uniquement des opérateurs titulaires d'un agrément français valide pour les paris sportifs et le poker en ligne.",
  },
  {
    question:
      "Quelles catégories d'opérateurs sont comparées sur HexaCote.com ?",
    answer:
      "HexaCote.com compare exclusivement les offres de paris sportifs en ligne et de poker en ligne proposées sur des domaines en .fr par des sociétés titulaires d'un agrément ANJ actif. Les casinos en ligne (machines à sous, roulette, blackjack, crash games) sont strictement interdits en France et exclus de ce site.",
  },
  {
    question:
      "Quelle est la différence entre un remboursement Cash, un Bonus sous conditions et un Freebet ?",
    answer:
      "Un remboursement en Cash crédite votre solde en argent réel (retirable uniquement après validation complète de vos pièces d'identité et RIB — procédure KYC). Un crédit de jeu non retirable (Freebet, Feebet, BonusBet ou jeton de pari) doit obligatoirement être rejoué : si le pari placé avec ce crédit est gagnant, seul le gain net (gain total moins la valeur faciale du crédit) est crédité en argent réel. Les conditions exactes varient selon chaque opérateur et doivent toujours être vérifiées sur le règlement officiel lié.",
  },
  {
    question:
      "Pourquoi les délais de retrait et le TRJ varient-ils d'un joueur ou d'un match à l'autre ?",
    answer:
      "En France, l'article L. 322-9-2 du Code de la sécurité intérieure plafonne le taux de retour aux joueurs (TRJ) moyen légal des paris sportifs afin de limiter les risques d'addiction ; la marge appliquée sur une rencontre dépend du sport et du type de pari. Quant aux retraits par virement SEPA, leur rapidité dépend systématiquement de la validation préalable du dossier KYC par l'opérateur, de la méthode de paiement utilisée et des délais interbancaires de votre établissement financier.",
  },
  {
    question:
      "Quel est le modèle économique d'HexaCote.com (Transparence Google Ads & Affiliation) ?",
    answer:
      "HexaCote.com est un site d'information gratuit qui n'encaisse aucune mise et ne gère aucun compte joueur. Lorsqu'un utilisateur majeur (+18) clique sur un lien sortant balisé rel=\"sponsored\" et ouvre un compte chez un opérateur agréé, l'éditeur peut percevoir une commission publicitaire. Consultez notre grille documentaire dans nos Conditions d'Utilisation.",
  },
  {
    question:
      "Quels recours officiels existent en cas de perte de contrôle sur le jeu ?",
    answer:
      "Tout joueur peut abaisser ses plafonds de dépôt ou activer une auto-exclusion depuis son espace client. Au niveau national, l'interdiction volontaire de jeux (valable 3 ans minimum sur tous les sites agréés ANJ) est gratuite sur anj.fr, et le service public Joueurs Info Service répond anonymement au 09 74 75 13 13 (appel non surtaxé).",
  },
];
