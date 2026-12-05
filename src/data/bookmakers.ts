export type VerticalType = "sport" | "poker" | "turf";

export interface BookmakerItem {
  id: string;
  rank: number;
  name: string;
  domain: string;
  ribbon: string;
  anjLicense: string;
  verticals: VerticalType[];
  verticalLabels: string[];
  rating: number;
  reviewCount: number;
  offerTitle: string;
  offerSubtext: string;
  refundType: "CASH RETIRABLE" | "CRÉDITS DE JEU (FREEBETS)" | "BONUS MIXTE";
  trjAverage: string;
  trjNumeric: number;
  minDepositEur: number;
  payoutDelay: string;
  instantPayout: boolean;
  liveStreaming: boolean;
  appRating: string;
  affiliateUrl: string;
  payments: string[];
  strengths: string[];
  watchouts: string[];
  subScores: {
    cotes: number;
    securiteAnj: number;
    ergonomie: number;
    paiements: number;
  };
  legalNotice: string;
}

export const PORTAL_META = {
  brand: "HexaCote",
  domain: "hexacote.com",
  fullUrl: "https://hexacote.com",
  tagline: "Observatoire Indépendant des Opérateurs Agréés ANJ",
  updatedMonth: "Décembre 2026",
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
    id: "betclic",
    rank: 1,
    name: "Betclic",
    domain: "betclic.fr",
    ribbon: "N°1 Expérience Mobile • Sélection HexaCote 2026",
    anjLicense: "Agrément ANJ n° 0011-PS-2010-06-07 / PH & PO",
    verticals: ["sport", "turf", "poker"],
    verticalLabels: ["Paris Sportifs", "Turf", "Poker"],
    rating: 9.8,
    reviewCount: 14890,
    offerTitle: "Jusqu'à 100 € remboursés en Feebets*",
    offerSubtext: "Si votre 1er pari est perdant, remboursement immédiat dès la fin du match",
    refundType: "CRÉDITS DE JEU (FREEBETS)",
    trjAverage: "94,5 %",
    trjNumeric: 94.5,
    minDepositEur: 10,
    payoutDelay: "Instantané (SEPA)",
    instantPayout: true,
    liveStreaming: true,
    appRating: "4,8 / 5",
    affiliateUrl: "https://www.betclic.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "PayPal", "Paysafecard", "Skrill", "Virement Instantané"],
    strengths: [
      "Versement des crédits de jeu dès le coup de sifflet final du premier pari",
      "Virement bancaire instantané disponible dès 10 € de retrait",
      "Betclic TV : diffusion vidéo en direct sur des dizaines de compétitions",
    ],
    watchouts: [
      "Crédits Feebets non encaissables directement (seul le gain net est retirable)",
      "Cotes parfois légèrement devancées par Winamax sur certaines affiches Ligue 1",
    ],
    subScores: {
      cotes: 9.6,
      securiteAnj: 9.9,
      ergonomie: 9.9,
      paiements: 9.8,
    },
    legalNotice:
      "*Offre réservée aux nouveaux joueurs majeurs (18+) résidant en France. 1er pari remboursé jusqu'à 100 € en Feebets (crédits de jeu non retirables) s'il est perdant. Règlement complet sur betclic.fr.",
  },
  {
    id: "winamax",
    rank: 2,
    name: "Winamax",
    domain: "winamax.fr",
    ribbon: "Meilleures Cotes Football • Remboursement Cash",
    anjLicense: "Agrément ANJ n° 003-PS-2014-05-14 & 003-PO-2010-06-05",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker #1"],
    rating: 9.7,
    reviewCount: 16120,
    offerTitle: "1er pari remboursé en CASH jusqu'à 100 €*",
    offerSubtext: "Montant intégralement retirable vers votre compte bancaire + offre Poker dédiée",
    refundType: "CASH RETIRABLE",
    trjAverage: "94,9 %",
    trjNumeric: 94.9,
    minDepositEur: 15,
    payoutDelay: "Instantané / < 15 min",
    instantPayout: true,
    liveStreaming: true,
    appRating: "4,8 / 5",
    affiliateUrl: "https://www.winamax.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "Google Pay", "PayPal", "Neteller", "Skrill", "Virement SEPA"],
    strengths: [
      "Remboursement du 1er pari perdant en argent réel (CASH) sans exigence de mise",
      "Cotes régulièrement classées n°1 sur le football européen et le tennis",
      "Accès direct à la plus grande table de Poker en ligne agréée ANJ en France",
    ],
    watchouts: [
      "Absence d'offre sur les courses hippiques (Turf)",
      "Interface dense pouvant demander un temps d'adaptation aux novices",
    ],
    subScores: {
      cotes: 9.9,
      securiteAnj: 9.8,
      ergonomie: 9.5,
      paiements: 9.7,
    },
    legalNotice:
      "*18+ uniquement. Nouveaux inscrits sur winamax.fr. Remboursement en cash jusqu'à 100 € sur le 1er pari sportif perdant selon modalités en vigueur. Voir conditions détaillées sur winamax.fr.",
  },
  {
    id: "unibet",
    rank: 3,
    name: "Unibet",
    domain: "unibet.fr",
    ribbon: "Écosystème Complet 3-en-1 : Sport, Turf & Poker",
    anjLicense: "Agrément ANJ n° 0007-PS-2010-06-05 / PH & PO",
    verticals: ["sport", "turf", "poker"],
    verticalLabels: ["Paris Sportifs", "Turf", "Poker"],
    rating: 9.5,
    reviewCount: 11840,
    offerTitle: "Jusqu'à 100 € de bonus Paris Sportifs*",
    offerSubtext: "Cumulable légalement avec les offres de bienvenue Turf et Poker agréées",
    refundType: "BONUS MIXTE",
    trjAverage: "94,2 %",
    trjNumeric: 94.2,
    minDepositEur: 10,
    payoutDelay: "Instantané à 24h",
    instantPayout: true,
    liveStreaming: true,
    appRating: "4,7 / 5",
    affiliateUrl: "https://www.unibet.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "PayPal", "Paysafecard", "Skrill", "Virement Bancaire"],
    strengths: [
      "Cumul possible des trois offres d'accueil (Sport + Hippique + Poker)",
      "Unibet TV très riche (NBA, Liga, Bundesliga, Serie A, Grands Chelems)",
      "Statistiques pré-match détaillées et fonction Cash Out partiel ou intégral",
    ],
    watchouts: [
      "Crédits de jeu attribués sous 24 heures après officialisation du résultat",
      "Validation documentaire KYC requise avant tout virement sortant",
    ],
    subScores: {
      cotes: 9.5,
      securiteAnj: 9.7,
      ergonomie: 9.4,
      paiements: 9.4,
    },
    legalNotice:
      "*Réservé aux majeurs (+18) non titulaires d'un compte Unibet.fr. Remboursement du 1er pari perdant en crédits de jeu non retirables jusqu'à 100 €. Voir conditions complètes sur unibet.fr.",
  },
  {
    id: "parions-sport",
    rank: 4,
    name: "Parions Sport en Ligne",
    domain: "enligne.parionssport.fdj.fr",
    ribbon: "Garantie Institutionnelle FDJ • Dépôt dès 5 €",
    anjLicense: "Agrément ANJ n° 0013-PS-2010-06-05",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker FDJ"],
    rating: 9.4,
    reviewCount: 13200,
    offerTitle: "Jusqu'à 100 € de crédits de jeu de bienvenue*",
    offerSubtext: "Seuil d'entrée accessible dès 5 € et sécurité du groupe FDJ United",
    refundType: "CRÉDITS DE JEU (FREEBETS)",
    trjAverage: "93,9 %",
    trjNumeric: 93.9,
    minDepositEur: 5,
    payoutDelay: "Virement SEPA Instantané",
    instantPayout: true,
    liveStreaming: true,
    appRating: "4,7 / 5",
    affiliateUrl: "https://www.enligne.parionssport.fdj.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "PayPal", "Paysafecard", "Virement Instantané"],
    strengths: [
      "Dépôt minimum le plus accessible du marché régulé français (5 €)",
      "Outils exemplaires de prévention et d'auto-modération intégrés au compte",
      "Support client francophone joignable par téléphone, messagerie et courriel",
    ],
    watchouts: [
      "Univers hippique non intégré sur cette application",
      "Interface web ordinateur plus sobre que sur mobile",
    ],
    subScores: {
      cotes: 9.2,
      securiteAnj: 10.0,
      ergonomie: 9.3,
      paiements: 9.5,
    },
    legalNotice:
      "*Offre soumise à conditions pour toute première inscription (+18 ans) sur Parions Sport en Ligne. Crédits de jeu non encaissables directement. Consultez le règlement sur enligne.parionssport.fdj.fr.",
  },
  {
    id: "pmu",
    rank: 5,
    name: "PMU.fr",
    domain: "pmu.fr",
    ribbon: "Institution Française du Turf & Remboursement Cash Sport",
    anjLicense: "Agrément ANJ n° 0002-PS-2010-06-07 & 0002-PH-2010-06-07",
    verticals: ["turf", "sport", "poker"],
    verticalLabels: ["Turf #1", "Paris Sportifs", "Poker"],
    rating: 9.2,
    reviewCount: 9870,
    offerTitle: "1er pari sportif remboursé en CASH jusqu'à 100 €*",
    offerSubtext: "Une offre d'accueil au choix : Paris Sportifs (Cash), Hippique ou Poker",
    refundType: "CASH RETIRABLE",
    trjAverage: "93,4 %",
    trjNumeric: 93.4,
    minDepositEur: 10,
    payoutDelay: "24h à 48h ouvrées",
    instantPayout: false,
    liveStreaming: true,
    appRating: "4,6 / 5",
    affiliateUrl: "https://www.pmu.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "PayPal", "Paysafecard", "Neosurf", "Virement SEPA"],
    strengths: [
      "Remboursement en argent réel retirable sur le volet Paris Sportifs",
      "Référence absolue des courses hippiques françaises et internationales (Quinté+)",
      "Service client primé en France pour sa disponibilité et sa pédagogie",
    ],
    watchouts: [
      "TRJ moyen sur le football légèrement en retrait face aux leaders",
      "Une seule offre de bienvenue sélectionnable par foyer entre Sport, Turf et Poker",
    ],
    subScores: {
      cotes: 8.9,
      securiteAnj: 9.9,
      ergonomie: 9.0,
      paiements: 9.1,
    },
    legalNotice:
      "*Interdit aux mineurs (-18 ans). Offre valable pour une 1ère ouverture de compte pmu.fr : remboursement cash jusqu'à 100 € (25 % à l'issue du pari + 75 % après confirmation du compte sous 30 jours).",
  },
  {
    id: "bwin",
    rank: 6,
    name: "bwin France",
    domain: "bwin.fr",
    ribbon: "Spécialiste Paris en Direct & Multi-Sports",
    anjLicense: "Agrément ANJ n° 0001-PS-2010-06-07",
    verticals: ["sport", "poker"],
    verticalLabels: ["Paris Sportifs", "Poker"],
    rating: 8.9,
    reviewCount: 7420,
    offerTitle: "Jusqu'à 100 € en jetons de pari sans pression*",
    offerSubtext: "Couverture approfondie des sports européens et interface live réactive",
    refundType: "CRÉDITS DE JEU (FREEBETS)",
    trjAverage: "93,2 %",
    trjNumeric: 93.2,
    minDepositEur: 10,
    payoutDelay: "24h à 48h",
    instantPayout: false,
    liveStreaming: true,
    appRating: "4,6 / 5",
    affiliateUrl: "https://sports.bwin.fr/",
    payments: ["Carte Bancaire", "Apple Pay", "PayPal", "Paysafecard", "Skrill", "Virement"],
    strengths: [
      "Module de paris en direct (Live) très visuel avec suivi graphique précis",
      "Fonction « Modifier mon pari » même après validation du ticket",
      "Large variété de marchés sur le tennis, le handball et le basketball européen",
    ],
    watchouts: [
      "Pas d'agrément hippique en France",
      "Remboursement sous forme de jeton de pari non retirable",
    ],
    subScores: {
      cotes: 8.9,
      securiteAnj: 9.6,
      ergonomie: 8.9,
      paiements: 8.8,
    },
    legalNotice:
      "*Offre soumise à conditions réservée aux nouveaux inscrits majeurs (+18) sur bwin.fr. Remboursement en jeton de pari gratuit jusqu'à 100 € si le 1er pari échoue. Détails sur sports.bwin.fr.",
  },
];

export const EDITORIAL_FAQS = [
  {
    question: "Pourquoi seuls les sites en .fr agréés par l'ANJ figurent-ils sur HexaCote ?",
    answer:
      "En République française, la loi n° 2010-476 encadrée par l'Autorité Nationale des Jeux (ANJ) n'autorise en ligne que trois catégories : les paris sportifs, les paris hippiques et le poker de cercle. Les casinos virtuels (machines à sous, roulette, blackjack, crash games) sont illégaux en France. HexaCote vérifie systématiquement la présence de chaque opérateur sur la liste blanche officielle anj.fr afin de garantir la protection légale des joueurs.",
  },
  {
    question: "Quel est le modèle économique d'HexaCote (Transparence Google Ads & Affiliation) ?",
    answer:
      "HexaCote.com est un observatoire et comparateur éditorial gratuit qui n'encaisse aucune mise et ne gère aucun compte joueur. Lorsqu'un utilisateur majeur (+18) clique sur un lien sortant identifié et ouvre un compte chez un opérateur agréé ANJ, nous pouvons percevoir une commission publicitaire. Cette rémunération ne modifie jamais le montant de vos offres et n'influence pas notre grille d'évaluation technique.",
  },
  {
    question: "Quelle est la différence concrète entre un remboursement Cash et en Crédits de jeu ?",
    answer:
      "Un remboursement en Cash (argent réel, proposé sous conditions chez Winamax ou PMU Sport) crédite votre solde principal et peut faire l'objet d'un virement vers votre compte bancaire. Un remboursement en crédits de jeu (Freebets / Feebets) doit obligatoirement être rejoué : en cas de pari gagnant avec un crédit de jeu, seul le bénéfice net (gain total diminué de la valeur du crédit) est versé en argent réel.",
  },
  {
    question: "La notation sur 10 implique-t-elle une probabilité supérieure de gagner de l'argent ?",
    answer:
      "En aucun cas. Tout jeu d'argent et de hasard comporte un aléa sportif imprévisible et une marge mathématique en faveur de l'opérateur (TRJ plafonné légalement à 85 % en moyenne annuelle en France). Notre note sur 10 mesure uniquement des critères objectifs de service : conformité ANJ, ergonomie des plafonds d'auto-limitation, compétitivité des cotes et rapidité des retraits.",
  },
  {
    question: "Quels recours et dispositifs existent en cas de perte de contrôle sur le jeu ?",
    answer:
      "Tout joueur peut paramétrer à la baisse ses limites de dépôt et s'auto-exclure directement depuis son compte agréé. Au niveau national, vous pouvez demander gratuitement une interdiction volontaire de jeux (valable 3 ans minimum sur tous les sites ANJ et casinos physiques) sur anj.fr, ou contacter anonymement Joueurs Info Service au 09 74 75 13 13 (appel non surtaxé, 7j/7 de 8h à 2h).",
  },
];
