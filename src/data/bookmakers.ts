export type VerticalType = "sport" | "poker";

export interface BookmakerItem {
  id: string;
  rank: number;
  name: string;
  legalEntity: string;
  domain: string;
  ribbon: string;
  anjLicenseSport: string;
  anjLicensePoker: string;
  anjDecisionRef: string;
  anjDecisionUrl: string;
  anjPokerDecisionUrl: string;
  verticals: VerticalType[];
  verticalLabels: string[];
  editorialScore: number;
  scoreJustification: string;
  offerTitle: string;
  offerSubtext: string;
  refundType:
    | "REMBOURSEMENT CASH (APRÈS KYC)"
    | "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)"
    | "BONUS DÉBLOCABLE PAR PALIERS (SOUS CONDITIONS)";
  minDepositEur: number;
  payoutInfo: string;
  sepaInstantSupported: boolean;
  publicAppNote: string;
  affiliateUrl: string;
  termsUrl: string;
  payments: string[];
  strengths: string[];
  watchouts: string[];
  /**
   * Barème documentaire strictement additif sur 10,0 points :
   * - agrementsModeration : / 3,0 pts (1,5 pt agrément PS actif + 1,5 pt agrément PO actif sur compte unique)
   * - modalitesOffre      : / 3,0 pts (3,0 Cash sans rejeu après KYC ; 2,5 Freebets 1x rejeu ; 2,0 Paliers/multi-étapes)
   * - depotsRetraits      : / 2,0 pts (1,0 dépôt min <= 10 € + 1,0 SEPA instantané documenté ou 0,5 SEPA standard)
   * - transparenceSupport : / 2,0 pts (1,0 apps iOS/Android & limites + 0,5 aide/email public + 0,5 chat/téléphone direct)
   */
  subScores: {
    agrementsModeration: number;
    modalitesOffre: number;
    depotsRetraits: number;
    transparenceSupport: number;
  };
  auditDate: string;
  legalNotice: string;
}

export const PORTAL_META = {
  brand: "HexaCote",
  domain: "hexacote.com",
  fullUrl: "https://www.hexacote.com",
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
    anjLicenseSport: "N° 0003-PS-2024-05-14-AGR-02 (Décision n° 2024-107)",
    anjLicensePoker: "N° 0003-PO-2025-09-08-AGR-03 (Décision n° 2025-124)",
    anjDecisionRef: "Décisions ANJ n° 2024-107 & n° 2025-124",
    anjDecisionUrl: "https://www.anj.fr/node/3056",
    anjPokerDecisionUrl:
      "https://anj.fr/sites/default/files/2025-06/D%C3%A9cision%202025-124_Renouvellement_Agr%C3%A9ment_PokerEnLigne_Winamax.pdf",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.5,
    scoreJustification:
      "3,0/3 (agréments PS + PO actifs) + 3,0/3 (remboursement Cash sans obligation de rejeu après KYC) + 2,0/2 (dépôt min. 10 € & virement SEPA instantané documenté) + 1,5/2 (apps iOS/Android, outils de limites et support par formulaire/courriel, sans ligne téléphonique).",
    offerTitle: "1er pari sportif perdant remboursé en CASH jusqu'à 100 €*",
    offerSubtext:
      "Remboursement en argent réel dans la limite du 1er dépôt (1er pari placé sous 30 jours, hors Cashout et paris système).",
    refundType: "REMBOURSEMENT CASH (APRÈS KYC)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (instantané disponible après validation KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android publiées",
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
      "Remboursement du 1er pari éligible perdant en solde réel (retirable une fois le dossier KYC validé)",
      "Double agrément ANJ couvrant les paris sportifs (2024-107) et le poker en ligne (2025-124)",
      "Règlement promotionnel public détaillant explicitement les exclusions (Cashout, grilles, systèmes)",
    ],
    watchouts: [
      "Tout retrait exige la validation préalable d'une pièce d'identité et d'un justificatif bancaire (KYC)",
      "Le premier pari éligible doit être engagé dans les 30 jours suivant le premier dépôt",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 3.0,
      depotsRetraits: 2.0,
      transparenceSupport: 1.5,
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
    ribbon: "Agréments ANJ Renouvelés 2025–2030 • Sport & Poker",
    anjLicenseSport: "N° 0011-PS-2025-09-08-AGR-03 (Décision n° 2025-148)",
    anjLicensePoker: "N° 0011-PO-2025-09-08-AGR-03 (Décision n° 2025-150)",
    anjDecisionRef: "Décisions ANJ n° 2025-148 & n° 2025-150",
    anjDecisionUrl: "https://anj.fr/node/3613",
    anjPokerDecisionUrl:
      "https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-150_Renouvellement_Agr%C3%A9ment_PokerEnLigne_Betclic.pdf",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.5,
    scoreJustification:
      "3,0/3 (agréments PS + PO renouvelés en juillet 2025) + 2,5/3 (remboursement en crédits Feebets non retirables à rejeu unique) + 2,0/2 (dépôt min. 10 € & virement SEPA instantané documenté) + 2,0/2 (apps iOS/Android, chat en direct 8h–minuit et courriel support@betclic.fr).",
    offerTitle: "1er pari perdant remboursé jusqu'à 100 € en Feebets*",
    offerSubtext:
      "Attribution en crédits de jeu non retirables (seul le gain net issu du rejeu des Feebets est encaissable).",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (instantané selon banque éligible & KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android publiées",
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
      "Agréments Paris Sportifs (2025-148) et Poker (2025-150) renouvelés pour 5 ans par l'ANJ",
      "Paramétrage immédiat des limites hebdomadaires de dépôt et de mise dès la création du compte",
      "Service client joignable par messagerie instantanée (8h–minuit) et courriel public",
    ],
    watchouts: [
      "Les Feebets sont des crédits de jeu non retirables : la mise gratuite n'est pas restituée dans le gain",
      "Certains moyens de paiement prépayés peuvent être exclus de l'éligibilité à l'offre selon les CGU",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 2.5,
      depotsRetraits: 2.0,
      transparenceSupport: 2.0,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*18+ uniquement. Nouveaux inscrits sur betclic.fr. Remboursement en crédits de jeu non retirables (Feebets) dans la limite fixée par l'offre en cours. Retraits soumis à vérification KYC et délais bancaires. Voir CGU sur betclic.fr.",
  },
  {
    id: "unibet",
    rank: 3,
    name: "Unibet",
    legalEntity:
      "FDJ Online Betting and Gaming France (OBGF) / SPS Betting France Ltd",
    domain: "unibet.fr",
    ribbon: "Marque En Ligne du Groupe FDJ United • Sport & Poker",
    anjLicenseSport:
      "N° 0007-PS-2025-07-09-AGR-03 & OBGF N° 0064-PS-2025-01-23-AGR-00",
    anjLicensePoker:
      "N° 0007-PO-2025-07-09-AGR-03 & OBGF N° 0064-PO-2025-01-23-AGR-00",
    anjDecisionRef: "Décisions ANJ n° 2025-128, 2025-130 & OBGF n° 2025-024",
    anjDecisionUrl: "https://www.anj.fr/node/3540",
    anjPokerDecisionUrl: "https://www.anj.fr/node/3325",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.0,
    scoreJustification:
      "3,0/3 (agréments PS + PO actifs ; marque unique en ligne de FDJ Online Betting and Gaming France depuis la fusion de ParionsSport en Ligne vers Unibet en mars 2026) + 2,5/3 (remboursement en BonusBet non retirables) + 2,0/2 (dépôt min. 10 € & SEPA instantané disponible après KYC) + 1,5/2 (apps iOS/Android et centre d'aide officiel aide.unibet.fr référencé par l'ANJ).",
    offerTitle: "1er pari sportif perdant remboursé jusqu'à 100 € en BonusBet*",
    offerSubtext:
      "Versement en BonusBet non retirables (regroupe désormais les activités en ligne Unibet et ex-ParionsSport en Ligne sous FDJ OBGF).",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA (instantané selon banque après validation KYC)",
    sepaInstantSupported: true,
    publicAppNote: "iOS & Android publiées",
    affiliateUrl: "https://www.unibet.fr/sport",
    termsUrl: "https://www.unibet.fr/promotions",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Skrill",
      "Virement Bancaire SEPA",
    ],
    strengths: [
      "Exploité au registre ANJ sous FDJ Online Betting and Gaming France (suite au regroupement Unibet / ParionsSport en Ligne de mars 2026)",
      "Portefeuille unique permettant de gérer ses plafonds de modération sur les paris sportifs et le poker",
      "Centre d'aide public détaillé (aide.unibet.fr) référencé sur l'annuaire officiel des services clients ANJ",
    ],
    watchouts: [
      "Les BonusBet ne sont pas retirables en espèces (seul le gain net au-delà de la mise gratuite est crédité en solde réel)",
      "Validation complète des justificatifs KYC requise avant l'exécution des virements sortants",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 2.5,
      depotsRetraits: 2.0,
      transparenceSupport: 1.5,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Interdit aux moins de 18 ans. Offre nouveaux clients sur unibet.fr (opéré par FDJ Online Betting and Gaming France) soumise aux conditions d'éligibilité, de dépôt et de délai consultables sur unibet.fr/promotions.",
  },
  {
    id: "pmu",
    rank: 4,
    name: "PMU Sport & Poker",
    legalEntity: "GIE Pari Mutuel Urbain (PMU)",
    domain: "pmu.fr",
    ribbon: "Opérateur Agréé • Offre Paris Sportifs en Cash (2 Tranches)",
    anjLicenseSport: "N° 0002-PS-2025-09-08-AGR-03 (Décision n° 2025-125)",
    anjLicensePoker: "N° 0002-PO-2025-09-08-AGR-03 (Décision n° 2025-127)",
    anjDecisionRef: "Décisions ANJ n° 2025-125 & n° 2025-127 du 17/06/2025",
    anjDecisionUrl: "https://anj.fr/node/3537",
    anjPokerDecisionUrl:
      "https://www.anj.fr/sites/default/files/2025-06/D%C3%A9cision%202025-127_Renouvellement_Agr%C3%A9ment_PokerEnLigne_PMU.pdf",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 9.0,
    scoreJustification:
      "3,0/3 (agréments PS n° 2025-125 et PO n° 2025-127 renouvelés jusqu'en 2030) + 2,5/3 (remboursement en Cash fractionné en tranches soumis à validation KYC sous 30 jours, offre unique non cumulable) + 1,5/2 (dépôt min. 10 € & virement SEPA standard) + 2,0/2 (apps iOS/Android, chat, téléphone et courriel).",
    offerTitle: "Offre de bienvenue Paris Sportifs jusqu'à 100 €*",
    offerSubtext:
      "Remboursement soumis au fractionnement contractuel et à la validation définitive du compte joueur sous 30 jours (voir pmu.fr/sport).",
    refundType: "REMBOURSEMENT CASH (APRÈS KYC)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA standard (24h à 72h ouvrées après KYC)",
    sepaInstantSupported: false,
    publicAppNote: "iOS & Android publiées",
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
      "Agréments Paris Sportifs (2025-125) et Poker (2025-127) renouvelés par l'ANJ jusqu'en septembre 2030",
      "Conditions contractuelles explicites sur les étapes de validation des pièces justificatives",
      "Service client complet (téléphone, messagerie et formulaire) et outils rigoureux de modération",
    ],
    watchouts: [
      "Une seule offre de bienvenue sélectionnable à l'ouverture du compte (non cumulable entre Sport et Poker)",
      "Délais de virement bancaire standard dépendant des jours ouvrés interbancaires",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 2.5,
      depotsRetraits: 1.5,
      transparenceSupport: 2.0,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*Réservé aux majeurs (+18) pour toute première ouverture de compte sur pmu.fr. L'offre Paris Sportifs est soumise à la confirmation définitive du compte joueur dans les délais requis. Voir règlement complet sur pmu.fr/sport/bonus-paris-sportifs/.",
  },
  {
    id: "bwin",
    rank: 5,
    name: "bwin France",
    legalEntity: "B.E.S. SAS",
    domain: "bwin.fr",
    ribbon: "Agréments ANJ Renouvelés Juillet 2025 • Sport & Poker",
    anjLicenseSport: "N° 0001-PS-2025-09-08-AGR-03 (Décision n° 2025-146)",
    anjLicensePoker: "N° 0001-PO-2025-09-08-AGR-03 (Décision n° 2025-147)",
    anjDecisionRef: "Décisions ANJ n° 2025-146 & n° 2025-147 du 24/07/2025",
    anjDecisionUrl:
      "https://anj.fr/sites/default/files/2025-07/D%C3%A9cision%202025-146_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_BES.pdf",
    anjPokerDecisionUrl: "https://www.anj.fr/node/3612",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 8.5,
    scoreJustification:
      "3,0/3 (agréments PS n° 2025-146 et PO n° 2025-147 renouvelés pour 5 ans à B.E.S. SAS) + 2,5/3 (jeton de pari gratuit non retirable à rejeu unique) + 1,5/2 (dépôt min. 10 € & virement SEPA standard après KYC) + 1,5/2 (apps iOS/Android et assistance via centre d'aide/formulaire).",
    offerTitle: "Jusqu'à 100 € en jeton de pari gratuit (1er pari perdant)*",
    offerSubtext:
      "Attribution sous forme de jeton de pari non retirable soumis aux conditions d'éligibilité publiées sur bwin.fr.",
    refundType: "CRÉDITS DE JEU NON RETIRABLES (FREEBETS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA standard (24h à 72h ouvrées après KYC)",
    sepaInstantSupported: false,
    publicAppNote: "iOS & Android publiées",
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
      "Exploité en France par B.E.S. SAS sous agréments ANJ n° 2025-146 (Sport) et n° 2025-147 (Poker)",
      "Interface unifiée permettant d'encadrer ses limites de dépôt et de mise sur le Sport et le Poker",
      "Dispositifs d'auto-exclusion temporaire ou définitive accessibles depuis le profil joueur",
    ],
    watchouts: [
      "Jeton de pari non encaissable directement (seul le gain net éventuel est versé en argent réel)",
      "Délai de traitement des retraits soumis à la vérification préalable des documents KYC",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 2.5,
      depotsRetraits: 1.5,
      transparenceSupport: 1.5,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*18+ uniquement. Nouveaux inscrits sur bwin.fr. Jeton de pari gratuit non retirable soumis à durée de validité et restrictions de marché précisées dans les conditions générales sur bwin.fr.",
  },
  {
    id: "pokerstars",
    rank: 6,
    name: "PokerStars Sports & Poker",
    legalEntity: "Reel Malta Limited",
    domain: "pokerstars.fr",
    ribbon: "Compte Unique Poker & Paris Sportifs • Agréments 2025–2030",
    anjLicenseSport: "N° 0006-PS-2025-05-15-AGR-02 (Décision n° 2025-115)",
    anjLicensePoker: "N° 0006-PO-2025-06-25-AGR-03 (Décision n° 2025-116)",
    anjDecisionRef: "Décisions ANJ n° 2025-115 & n° 2025-116 du 15/05/2025",
    anjDecisionUrl:
      "https://www.anj.fr/sites/default/files/2025-05/D%C3%A9cision%202025-115_Renouvellement_Agr%C3%A9ment_ParisSportifsEnLigne_REEL%20MALTA.pdf",
    anjPokerDecisionUrl:
      "https://anj.fr/sites/default/files/2025-05/D%C3%A9cision%202025-116_Renouvellement_Agr%C3%A9ment_PokerEnLigne_REEL%20MALTA.pdf",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker en ligne"],
    editorialScore: 8.0,
    scoreJustification:
      "3,0/3 (agréments PS n° 2025-115 et PO n° 2025-116 renouvelés en mai 2025 à Reel Malta Limited) + 2,0/3 (bonus 1er dépôt jusqu'à 100 € libérable par paliers de points d'échange sous 30 jours après vérification KYC, non cumulable entre produits) + 1,5/2 (dépôt min. 10 € & virement SEPA standard) + 1,5/2 (apps iOS/Android et assistance via centre d'aide en ligne).",
    offerTitle: "Bonus 1er dépôt jusqu'à 100 € (Poker ou Paris Sportifs)*",
    offerSubtext:
      "Dépôt min. 10 € : déblocage progressif par paliers sous 30 jours après vérification KYC selon l'offre choisie sur pokerstars.fr.",
    refundType: "BONUS DÉBLOCABLE PAR PALIERS (SOUS CONDITIONS)",
    minDepositEur: 10,
    payoutInfo: "Virement SEPA standard (après validation complète KYC)",
    sepaInstantSupported: false,
    publicAppNote: "iOS & Android publiées",
    affiliateUrl: "https://www.pokerstars.fr/sports/",
    termsUrl: "https://www.pokerstars.fr/poker/promotions/bonus/",
    payments: [
      "Carte Bancaire",
      "Apple Pay",
      "PayPal",
      "Paysafecard",
      "Skrill",
      "Neteller",
      "Virement SEPA",
    ],
    strengths: [
      "Agréments Paris Sportifs (2025-115) et Poker (2025-116) renouvelés pour 5 ans à Reel Malta Limited",
      "Solde et limites de jeu unifiés entre pokerstars.fr et la rubrique Paris Sportifs",
      "Conditions détaillées sur les paliers d'échange et l'obligation de vérification préalable du compte",
    ],
    watchouts: [
      "Une seule offre de premier dépôt applicable par nouveau joueur sur l'ensemble des produits PokerStars",
      "Déblocage par paliers soumis à des conditions d'activité dans un délai strict de 30 jours",
    ],
    subScores: {
      agrementsModeration: 3.0,
      modalitesOffre: 2.0,
      depotsRetraits: 1.5,
      transparenceSupport: 1.5,
    },
    auditDate: "06/12/2026",
    legalNotice:
      "*18+ uniquement. Nouveaux déposants sur pokerstars.fr (dépôt min. 10 €). Vérification d'identité obligatoire. Une seule offre de premier dépôt par joueur ; libération soumise aux conditions et délais de 30 jours publiés sur pokerstars.fr.",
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
      "La rémunération affiliée influence-t-elle la sélection et le classement des opérateurs ?",
    answer:
      "Conformément à l'article L. 111-7 du Code de la consommation, nous précisons que HexaCote.com présente un panel non exhaustif de 6 opérateurs titulaires d'un agrément ANJ actif (sur 17 opérateurs agréés en France). L'existence d'accords d'affiliation et de commissions commerciales peut influer sur la sélection des opérateurs présentés ainsi que sur leur ordre d'affichage par défaut (« Ordre de présentation »), en particulier à score égal. En revanche, la rémunération ne modifie jamais le calcul arithmétique du score documentaire sur 10 points et aucun opérateur dépourvu d'agrément ANJ ne peut être référencé.",
  },
  {
    question:
      "Pourquoi ParionsSport en Ligne n'apparaît-il plus séparément d'Unibet en 2026 ?",
    answer:
      "À la suite de la réorganisation des activités en ligne en concurrence du groupe FDJ United et de la migration finalisée fin mars 2026, les comptes et activités en ligne de ParionsSport en Ligne ont été regroupés sous la marque Unibet (unibet.fr), rattachée au pôle FDJ Online Betting and Gaming France (OBGF) au registre public de l'ANJ (aux côtés de ParionsSport Point de Vente qui demeure dédié au réseau physique).",
  },
  {
    question:
      "Quelle est la différence entre un remboursement Cash, un Freebet et un bonus par paliers ?",
    answer:
      "Un remboursement en Cash crédite votre solde en argent réel (retirable uniquement après validation complète de vos pièces d'identité et RIB — procédure KYC). Un crédit de jeu non retirable (Freebet, Feebet, BonusBet ou jeton de pari) doit être rejoué : seul le gain net (gain total moins la mise gratuite) est crédité en argent réel. Un bonus par paliers se débloque progressivement en fonction de votre activité dans un délai limité (souvent 30 jours). Vérifiez systématiquement le règlement officiel lié sur chaque carte.",
  },
  {
    question:
      "Comment est calculé le score documentaire sur 10 points ?",
    answer:
      "Notre score sur 10 additionne quatre critères strictement documentaires et vérifiables publiquement : (1) Agréments ANJ Sport & Poker actifs sur compte unique (sur 3 pts), (2) Nature contractuelle de l'offre de bienvenue (sur 3 pts : 3,0 pour Cash sans rejeu après KYC, 2,5 pour Freebet à rejeu unique, 2,0 pour bonus par paliers), (3) Seuil de dépôt minimum <= 10 € et virement SEPA instantané documenté (sur 2 pts), et (4) Applications mobiles publiées et diversité des canaux publics de support client (sur 2 pts). Ce score ne mesure jamais une probabilité de gain.",
  },
  {
    question:
      "Quels recours officiels existent en cas de perte de contrôle sur le jeu ?",
    answer:
      "Tout joueur peut abaisser ses plafonds de dépôt ou activer une auto-exclusion depuis son espace client. Au niveau national, l'interdiction volontaire de jeux (valable 3 ans minimum sur tous les sites agréés ANJ) est gratuite sur anj.fr, et le service public Joueurs Info Service répond anonymement au 09 74 75 13 13 (appel non surtaxé).",
  },
];
