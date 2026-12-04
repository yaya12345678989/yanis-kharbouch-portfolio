export const CONTACT = {
  email: 'yanis.kharbouch@edu.ece.fr',
  linkedin: 'https://www.linkedin.com/in/yanis-kharbouch',
  phone: '+33 6 28 22 59 18',
};

export const COPY = {
  fr: {
    langSwitch: 'EN',
    chrome: {
      name: 'Yanis Kharbouch',
      role: 'INGÉNIEUR FINANCE QUANTITATIVE',
      year: 'PORTFOLIO — 2026',
      motto: 'TAUX · CHANGE · ALM · PYTHON',
      location: 'BASÉ À PARIS · DISPO JANV. 2027',
    },
    hero: {
      title: 'Yanis Kharbouch',
      body: "Ingénieur finance quantitative diplômé de l'ECE Paris, passé par l'ALM Treasury de BNP Paribas et les risques chez Groupe BPCE. J'allie maîtrise du bilan, ingénierie Python et culture client pour la salle des marchés — sales taux, change et crédit.",
      scroll: 'SCROLL',
    },
    resumeTitle: 'Parcours',
    timeline: [
      {
        id: 'point-prepa',
        period: '2021 – 2023',
        badge: 'PTSI',
        badgeClass: 'is-prepa',
        place: 'Lycée Gustave Eiffel · Bordeaux',
        role: 'Classes préparatoires scientifiques (PTSI)',
        points: [
          'Mathématiques, physique, modélisation et rigueur analytique.',
          'Fondations quantitatives pour le cycle ingénieur finance.',
        ],
        tags: ['Mathématiques', 'Modélisation', 'Rigueur'],
      },
      {
        id: 'point-ece',
        period: '2023 – Nov. 2026',
        badge: 'ECE',
        badgeClass: 'is-ece',
        place: 'ECE Paris · Londres',
        role: "Diplôme d'ingénieur — Spécialisation Finance (Diplômé)",
        points: [
          'Majeure finance quantitative : dérivés, taux, obligations, Black-Scholes, ALM · Le Hull (lu en entier).',
          'Échange universitaire : Omnes Education, Londres.',
          'Certifications : AMF · TOEIC (850) · HKUST (Statistics for Financial Analysis) · DataScientest (Python).',
        ],
        tags: ['Diplômé 2026', 'AMF', 'TOEIC 850', 'Le Hull (lu en entier)'],
      },
      {
        id: 'point-bpce',
        period: 'Avr. – Août 2025',
        badge: 'BPCE',
        badgeClass: 'is-bpce',
        place: 'Groupe BPCE (RPNB) · Paris',
        role: 'Analyste Data & Risques',
        points: [
          'Reporting Solvabilité II automatisé de bout en bout (Python / SQL) et formation des utilisateurs.',
          'Base de données risques (SQLite / SQLAlchemy) avec pipeline de validation, alimentée par Bloomberg (yields obligataires, indices immobiliers européens).',
          'Supports Comité des Risques Groupe : dashboard ratios réglementaires et prototype Power BI.',
        ],
        tags: ['Python', 'SQLAlchemy', 'Bloomberg', 'Solvabilité II', 'Power BI'],
      },
      {
        id: 'point-bnp',
        period: 'Févr. – Août 2026',
        badge: 'BNP',
        badgeClass: 'is-bnp',
        place: 'BNP Paribas · Paris',
        role: 'ALMT Resources Management Officer (Stage fin d’études)',
        points: [
          'Logiciel payant remplacé par une application Python construite de A à Z : repricing intra-groupe et contrôle d’écart au marché (seuil 20 pb).',
          'Monitoring hebdomadaire des OCI du coussin de liquidité (sensibilités taux & spread), réconciliation Middle Office / BPMiX.',
          'Audit des prix de transfert automatisé via Bloomberg (BQL) — tous les tests concluants — et industrialisation du dashboard Power BI (RWA, OCI, HQLA, LCR, NSFR, G-SIB).',
        ],
        tags: ['ALM Treasury', 'Bloomberg BQL', 'Python', 'LCR / NSFR', 'Power BI'],
      },
      {
        id: 'point-mandify',
        period: 'Sept. 2025 – Nov. 2026',
        badge: 'MDF',
        badgeClass: 'is-mandify',
        place: 'Mandify · Paris',
        role: "Forward Deployed Engineer (Projet d'étude)",
        points: [
          'Systèmes IA conçus et déployés pour des agences immobilières : agent vocal ElevenLabs, 11 workflows n8n générés en Python, Claude API et Supabase.',
          'Assistant multi-agents sur Claude Code & MCP : 5 agents IA spécialisés, 30 skills réutilisables et garde-fous API.',
          'Cycle de vente mené seul de bout en bout (prospection, découverte, closing, onboarding, suivi hebdomadaire) — 1er client : 40 k€ CA.',
        ],
        tags: ['Vente B2B', 'Claude Code / MCP', 'n8n / Python', '40 k€ CA'],
      },
      {
        id: 'point-qrt',
        period: 'Nov. 2026',
        badge: 'QRT',
        badgeClass: 'is-qrt',
        place: 'Concours QRT × ENS · Paris',
        role: "Challenge Data — Prédiction d'allocations d'actifs (Top 1 %)",
        points: [
          '14e sur 1 900+ candidats (Top 1 %), 80,9 % de précision sur 527 000 lignes de marché (4 bourses asiatiques, chronologie reconstituée).',
          'Reconstruction adaptative des pondérations par cours publics, validation croisée purgée par blocs et correcteur ensembliste en Python.',
          'Disponible dès janvier 2027 — Paris, Londres, Genève, Luxembourg (CDI, Graduate, VIE).',
        ],
        tags: ['14e / 1 900+', 'Top 1 %', '80,9 % précis', 'Marathon 3h55'],
        showLinks: true,
      },
    ],
    works: {
      title: 'Réalisations',
      subtitle: 'Cliquez sur une ligne pour ouvrir le détail',
      hint: 'CONTINUER À SCROLLER',
      close: 'Fermer',
      visitLinkedin: 'Voir sur LinkedIn',
      categories: [
        {
          no: '01',
          title: 'ALM & Taux',
          tagline: 'BNP Paribas · ALMT Resources Management',
          cover: './works/covers/alm.jpg',
          footLabel: 'Stack',
          footText: 'Python (pandas, NumPy, tkinter) · Bloomberg BQL · Power BI · Alteryx · R2.0 · Onca',
          items: [
            {
              slug: 'bnp-pricing',
              name: 'Contrôle de pricing réglementaire en Python',
              metric: 'Seuil 20 pb',
              tags: ['Logiciel remplacé', 'App desktop'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Application Python autonome remplaçant un outil sous licence externe.',
              badges: ['Python', 'pandas / NumPy', 'tkinter', 'Seuil 20 pb', 'Licence supprimée'],
              sections: [
                {
                  heading: 'Le problème',
                  paragraphs: [
                    "Le contrôle réglementaire des prix intra-groupe (Loan & Deposit) reposait sur un logiciel externe payant, rigide et coûteux en maintenance.",
                  ],
                },
                {
                  heading: 'Ce que j’ai construit',
                  bullets: [
                    'Développement de A à Z d’une application Python avec interface graphique (tkinter) exploitable directement par l’équipe.',
                    'Consolidation automatique des fichiers mensuels Loan & Deposit et jointure au référentiel ALMT.',
                    'Repricing intra-groupe complet et alerte automatique sur tout écart supérieur à 20 points de base face au prix de marché.',
                  ],
                },
                {
                  heading: 'Impact',
                  quote:
                    "Le logiciel payant a été retiré au profit de l'application interne, avec un contrôle plus rapide, auditable et sans coût de licence.",
                },
              ],
            },
            {
              slug: 'bnp-oci',
              name: 'Suivi hebdomadaire OCI & Coussin de liquidité',
              metric: 'Hebdomadaire',
              tags: ['Taux & Spread', 'Middle Office'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Pilotage des sensibilités obligataires du buffer de liquidité Groupe.',
              badges: ['OCI', 'Sensibilité Taux', 'Sensibilité Spread', 'BPMiX', 'Middle Office'],
              sections: [
                {
                  heading: 'Enjeu bilan',
                  paragraphs: [
                    "Les titres détenus dans le coussin de liquidité (HQLA) génèrent des variations d'OCI sensibles aux mouvements de taux et de spreads de crédit.",
                  ],
                },
                {
                  heading: 'Contribution',
                  bullets: [
                    'Suivi hebdomadaire des sensibilités taux et spread des portefeuilles obligataires.',
                    'Fiabilisation des chiffres et réconciliation systématique avec le Middle Office et BPMiX.',
                    'Compréhension directe des contraintes concrètes d’un trésorier bancaire — base du dialogue client côté sales taux & crédit.',
                  ],
                },
              ],
            },
            {
              slug: 'bnp-bql',
              name: 'Audit des prix de transfert via Bloomberg BQL',
              metric: '100 % concluant',
              tags: ['Bloomberg BQL', 'Audit fiscal'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Automatisation de la collecte de marché pour le rapport annuel aux autorités fiscales.',
              badges: ['Bloomberg BQL', 'Transfer Pricing', 'Excel', 'Conformité'],
              sections: [
                {
                  heading: 'Refonte du process',
                  bullets: [
                    'Refonte complète du classeur d’audit des prix de transfert intra-groupe.',
                    'Automatisation de la récupération des courbes et données de marché via une formule Bloomberg (BQL).',
                    'Rédaction du compte rendu annuel destiné aux autorités fiscales : ensemble des tests passés avec succès.',
                  ],
                },
              ],
            },
            {
              slug: 'bnp-powerbi',
              name: 'Industrialisation du dashboard Ressources Groupe',
              metric: '6 indicateurs',
              tags: ['Power BI', 'RWA · LCR · NSFR'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Diffusion équipe sur Power BI Report Server des ratios clés du bilan.',
              badges: ['Power BI', 'RWA', 'OCI', 'HQLA', 'LCR / NSFR', 'G-SIB'],
              sections: [
                {
                  heading: 'Déploiement',
                  paragraphs: [
                    "Industrialisation et mise en production d'un tableau de bord unifié regroupant RWA, OCI, HQLA, LCR, NSFR et indicateurs G-SIB, diffusé à l'équipe ALMT via Power BI Report Server.",
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '02',
          title: 'Concours Quant',
          tagline: 'QRT × ENS · Challenge Data',
          cover: './works/covers/qrt.jpg',
          footLabel: 'Méthode',
          footText: 'Séries temporelles · Validation croisée purgée · Modèles à noyau · Gradient Boosting · Python',
          items: [
            {
              slug: 'qrt-ranking',
              name: 'Prédiction de performance d’allocations d’actifs',
              metric: '14e / 1 900+',
              tags: ['Top 1 %', '80,9 % précis'],
              kicker: 'Concours QRT × ENS · Nov. 2026',
              subtitle: "Défi quantitatif d'un fonds systématique majeur : prédire le signe du rendement du lendemain.",
              badges: ['14e / 1 900+', 'Top 1 %', '80,9 % précision', '527 000 lignes', 'Python'],
              sections: [
                {
                  heading: 'Le défi',
                  paragraphs: [
                    "Sur 527 073 lignes d'entraînement (2005–2015) et 31 870 lignes de test (2016–2025), prédire si une allocation d'actions aux poids cachés gagnera ou perdra à la prochaine séance — avec des dates volontairement masquées.",
                  ],
                },
                {
                  heading: 'Démarche scientifique',
                  bullets: [
                    'Exploration méthodique des corrélations inter-allocations permettant d’identifier les 4 bourses sous-jacentes (Tokyo, Hong Kong, Séoul, Shanghai).',
                    'Reconstitution de la chronologie exacte des séances masquées.',
                    'Estimation dynamique des poids via les cours publics (modèles à noyau adaptatifs) et validation stricte par blocs temporels purgés.',
                  ],
                },
                {
                  heading: 'Résultat',
                  quote:
                    'Score public de 0,8094 — 14e place sur plus de 1 900 participants (Top 1 %), contre 0,50 au hasard.',
                },
              ],
            },
            {
              slug: 'qrt-structure',
              name: 'Cartographie des 4 bourses & chronologie cachée',
              metric: '527k lignes',
              tags: ['Tokyo · HK · Séoul · Shanghai'],
              kicker: 'Concours QRT × ENS · Exploration',
              subtitle: 'Déconstruction complète de la structure cachée du jeu de données.',
              badges: ['Data Forensics', 'NumPy', 'Calendriers boursiers'],
              sections: [
                {
                  heading: 'Découvertes clés',
                  bullets: [
                    'Identification de 70 allocations répliquées sur 4 places asiatiques distinctes.',
                    'Recalage sur les calendriers de jours fériés propres à chaque bourse.',
                    'Mise en place d’une métrique de validation locale parfaitement alignée sur le classement public.',
                  ],
                },
              ],
            },
            {
              slug: 'qrt-model',
              name: 'Pipeline de reconstruction & correcteur ensembliste',
              metric: '+2,11 pts',
              tags: ['Noyaux adaptatifs', 'HGB'],
              kicker: 'Concours QRT × ENS · Modélisation',
              subtitle: 'Sélection d’univers, régularisation par allocation et correction de biais.',
              badges: ['Kernel Ridge', 'HistGradientBoosting', 'LOO CV', 'Python'],
              sections: [
                {
                  heading: 'Ingénierie de précision',
                  bullets: [
                    'Intégration de titres radiés historiques pour éliminer le biais de survivant sur le KOSPI.',
                    'Régularisation adaptée à chaque allocation par validation croisée Leave-One-Out.',
                    'Combinaison pondérée de plusieurs horizons temporels et correcteur gradient boosting sur les cas ambigus.',
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '03',
          title: 'Risques & Data',
          tagline: 'Groupe BPCE (RPNB) · Risques Groupe',
          cover: './works/covers/risk.jpg',
          footLabel: 'Stack',
          footText: 'Python (pandas, SQLAlchemy, openpyxl) · SQL · Bloomberg · Power BI · Excel',
          items: [
            {
              slug: 'bpce-s2',
              name: 'Automatisation du reporting Solvabilité II',
              metric: 'Python / SQL',
              tags: ['Production', 'Utilisateurs formés'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Remplacement de traitements manuels répétitifs par un pipeline fiable et documenté.',
              badges: ['Solvabilité II', 'Python', 'SQL', 'Formation équipes'],
              sections: [
                {
                  heading: 'Réalisation',
                  bullets: [
                    'Conception et mise en production d’un outil Python/SQL automatisant la production du reporting Solvabilité II.',
                    'Réduction drastique des risques d’erreur manuelle sur les extractions réglementaires.',
                    'Documentation claire et formation directe des utilisateurs métiers pour garantir la reprise autonome après le stage.',
                  ],
                },
              ],
            },
            {
              slug: 'bpce-db',
              name: 'Base de données Risques alimentée par Bloomberg',
              metric: 'SQLAlchemy',
              tags: ['Obligations', 'Indices immobiliers'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Centralisation et validation automatisée des séries de marché.',
              badges: ['SQLite', 'SQLAlchemy', 'Bloomberg', 'Data Quality'],
              sections: [
                {
                  heading: 'Architecture',
                  bullets: [
                    'Modélisation d’une base SQLite/SQLAlchemy structurant les historiques de rendements obligataires et d’indices immobiliers européens.',
                    'Pipeline de validation automatique (détection de valeurs manquantes, cohérence des dates et unités) avant insertion.',
                  ],
                },
              ],
            },
            {
              slug: 'bpce-comite',
              name: 'Supports Comité des Risques Groupe',
              metric: 'Direction',
              tags: ['Ratios réglementaires', 'Power BI'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Restitution claire des indicateurs réglementaires pour la gouvernance.',
              badges: ['Comité des Risques', 'Power BI', 'Excel', 'Reporting'],
              sections: [
                {
                  heading: 'Livrables',
                  bullets: [
                    'Tableau de bord Excel automatisé des ratios réglementaires destiné au Comité des Risques Groupe.',
                    'Prototype Power BI connecté directement à la base interne pour une lecture interactive des tendances.',
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '04',
          title: 'IA & Vente Terrain',
          tagline: 'Mandify · Projet d’étude (2025–2026)',
          cover: './works/covers/ai.jpg',
          footLabel: 'Ce que ça prouve',
          footText: 'Capacité à écouter un client, bâtir vite en Python/IA, encaisser des refus et délivrer en production',
          items: [
            {
              slug: 'mandify-voice',
              name: 'Pipeline IA & Agent Vocal de qualification',
              metric: '11 workflows',
              tags: ['n8n', 'Claude API', 'Supabase'],
              kicker: 'Mandify · Projet d’étude · 2025–2026',
              subtitle: 'Chaîne complète de qualification téléphonique et de suivi client déployée en conditions réelles.',
              badges: ['Python', '11 workflows n8n', 'Claude API', 'ElevenLabs', 'Supabase'],
              sections: [
                {
                  heading: 'Système déployé',
                  bullets: [
                    '11 workflows n8n générés programmatiquement en Python, reliés à une base Supabase.',
                    'Agent vocal ElevenLabs qualifiant les vendeurs par téléphone, suivi d’une étape d’analyse structurée via Claude (API Anthropic).',
                    'Testé et validé de bout en bout en situation réelle.',
                  ],
                },
              ],
            },
            {
              slug: 'mandify-agents',
              name: 'Assistant multi-agents sur Claude Code & MCP',
              metric: '5 agents IA',
              tags: ['30 skills', 'Garde-fous API'],
              kicker: 'Mandify · Ingénierie Agentique',
              subtitle: 'Orchestration de sous-agents spécialisés connectés au CRM et aux outils quotidiens.',
              badges: ['Claude Code', 'MCP', '5 sous-agents', '30 skills', 'Hooks'],
              sections: [
                {
                  heading: 'Architecture',
                  bullets: [
                    '5 sous-agents spécialisés avec routage automatique, 30 skills réutilisables et 5 hooks (dont garde-fou budgétaire sur les API payantes).',
                    'Connexion via MCP à Supabase, Gmail, Google Agenda et Chrome.',
                  ],
                },
              ],
            },
            {
              slug: 'mandify-sales',
              name: 'Cycle commercial complet mené seul',
              metric: '40 k€ CA',
              tags: ['Prospection', 'Découverte', 'Closing'],
              kicker: 'Mandify · Expérience Vente',
              subtitle: 'De la prise de contact à froid jusqu’à la signature et au suivi hebdomadaire.',
              badges: ['Prospection à froid', 'Découverte besoin', 'Closing', 'Onboarding', '40 k€'],
              sections: [
                {
                  heading: 'L’école de la vente',
                  paragraphs: [
                    "Mené en parallèle des études jusqu'à l'obtention du diplôme, ce projet m'a confronté au terrain : prospecter, écouter les vraies douleurs d'un décideur avant de proposer une solution, défendre un prix et assurer le suivi.",
                  ],
                },
                {
                  heading: 'Lien direct avec le Sales CIB',
                  quote:
                    "J'y ai appris à écouter avant de pitcher — aujourd'hui j'apporte cette énergie commerciale et ma maîtrise ALM/taux à une salle des marchés.",
                },
              ],
            },
          ],
        },
        {
          no: '05',
          title: 'Hull 10e · 37 Projets',
          tagline: 'Options, Futures & Dérivés · Données Réelles',
          cover: './hull-charts/ch32.png',
          footLabel: 'Sources réelles',
          footText: 'FRED (32 séries 2020–déc. 2026) · U.S. Treasury 1M–30Y · Open-Meteo Paris · 37 scripts Python vérifiés',
          items: [
            {
              slug: 'hull-block-1',
              name: 'Ch. 01–09 · Futures, Courbe de Taux, Swaps & XVA',
              metric: '9 projets',
              tags: ['US Treasury', 'Jet Fuel', 'CVA/FVA'],
              kicker: 'Hull 10e · Bloc 1 (Ch. 01 à 09) · Python',
              subtitle: 'Couverture FX, cross-hedge kérosène, bootstrap zéro-coupon, CTD, IRS 5Y, CDO 2007 et XVA sur données réelles.',
              badges: ['Ch. 01–09', 'US Treasury 03/12/2026', 'FRED', 'Bootstrap', 'XVA / CVA'],
              hullRange: [1, 9],
              chartImg: './hull-charts/ch04.png',
              sections: [
                {
                  heading: 'Ce que démontre ce bloc',
                  paragraphs: [
                    "Chaque chapitre de la partie Taux & Futures du Hull est codé de zéro en Python et exécuté sur des séries de marché réelles (US Treasury 1M–30Y, FRED SOFR / €STR / Jet Fuel / Heating Oil / ICE BofA OAS).",
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-2',
              name: 'Ch. 10–21 · Options, BSM, Grecques, Smile & EDP',
              metric: '12 projets',
              tags: ['Delta-Hedge', 'SABR', 'Crank-Nicolson'],
              kicker: 'Hull 10e · Bloc 2 (Ch. 10 à 21) · Python',
              subtitle: 'Backtest delta-hedging S&P 500 réel, parité Call-Put, arbres CRR, smile SABR, Breeden-Litzenberger et benchmark EDP/MC.',
              badges: ['Ch. 10–21', 'BSM EDP', 'Delta-Hedging', 'SABR Skew', 'Crank-Nicolson'],
              hullRange: [10, 21],
              chartImg: './hull-charts/ch19.png',
              sections: [
                {
                  heading: 'Ce que démontre ce bloc',
                  paragraphs: [
                    "De la vérification de l'EDP BSM à 10⁻¹² jusqu'au backtest de delta-hedging sur le S&P 500 réel avec attribution Gamma-Thêta et extraction de densité risque-neutre.",
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-3',
              name: 'Ch. 22–28 · VaR/ES FRTB, GARCH, Crédit & Exotiques',
              metric: '7 projets',
              tags: ['FRTB 97,5%', 'CDS/CDO', 'Heston/LSM'],
              kicker: 'Hull 10e · Bloc 3 (Ch. 22 à 28) · Python',
              subtitle: 'VaR/ES multi-actifs, GARCH(1,1) MLE, échelle OAS réelle AA→CCC, pricer CDS/CDO, Autocall Phoenix, Heston et Margrabe.',
              badges: ['Ch. 22–28', 'VaR & ES FRTB', 'GARCH(1,1)', 'CDS / CS01', 'Autocall & Heston'],
              hullRange: [22, 28],
              chartImg: './hull-charts/ch25.png',
              sections: [
                {
                  heading: 'Ce que démontre ce bloc',
                  paragraphs: [
                    "Modélisation complète des risques de marché et de crédit sur données FRED 2020–2026 : backtest Bâle, calibration GARCH MLE, spreads OAS réels et pricing d'exotiques.",
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-4',
              name: 'Ch. 29–37 · Taux Avancés, Climat, Options Réelles & Crises',
              metric: '9 projets',
              tags: ['Hull-White 1F', 'PCA US', 'HDD Paris'],
              kicker: 'Hull 10e · Bloc 4 (Ch. 29 à 37) · Python',
              subtitle: 'Caps/Swaptions Black-76, Quanto Nikkei, Vasicek/CIR, arbre Hull-White exact (10⁻¹⁶), PCA 3-facteurs, HDD Paris réels et LTCM.',
              badges: ['Ch. 29–37', 'Hull-White 1F', 'Multi-Courbes', 'Quanto Nikkei', 'HDD Paris'],
              hullRange: [29, 37],
              chartImg: './hull-charts/ch33.png',
              sections: [
                {
                  heading: 'Ce que démontre ce bloc',
                  paragraphs: [
                    "Maîtrise des modèles de taux sans arbitrage (Hull-White 1F calibré à 10⁻¹⁶, PCA 3-facteurs US Treasury), dérivés climatiques sur températures réelles de Paris et analyse quantitative des crises Metallgesellschaft & LTCM.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
  en: {
    langSwitch: 'FR',
    chrome: {
      name: 'Yanis Kharbouch',
      role: 'QUANTITATIVE FINANCE ENGINEER',
      year: 'PORTFOLIO — 2026',
      motto: 'RATES · FX · ALM · PYTHON',
      location: 'PARIS BASED · AVAILABLE JAN 2027',
    },
    hero: {
      title: 'Yanis Kharbouch',
      body: 'Quantitative Finance Engineer graduated from ECE Paris, formerly in ALM Treasury at BNP Paribas and Risk Analytics at Groupe BPCE. Combining balance-sheet rigor, bespoke Python engineering, and client-facing drive for the trading floor — Rates, FX & Credit Sales.',
      scroll: 'SCROLL',
    },
    resumeTitle: 'Résumé',
    timeline: [
      {
        id: 'point-prepa',
        period: '2021 – 2023',
        badge: 'PTSI',
        badgeClass: 'is-prepa',
        place: 'Lycée Gustave Eiffel · Bordeaux',
        role: 'Preparatory Classes for French Grandes Écoles (PTSI)',
        points: [
          'Intensive mathematics, physics, modelling, and analytical rigor.',
          'Quantitative foundation leading to financial engineering.',
        ],
        tags: ['Mathematics', 'Modelling', 'Analytics'],
      },
      {
        id: 'point-ece',
        period: '2023 – Nov. 2026',
        badge: 'ECE',
        badgeClass: 'is-ece',
        place: 'ECE Paris · London',
        role: 'MEng in Financial Engineering (Graduated)',
        points: [
          'Quantitative finance major: derivatives, fixed income, swaps, Black-Scholes, ALM · Hull (read in full).',
          'Academic exchange: Omnes Education, London.',
          'Certifications: AMF · TOEIC (850) · HKUST (Statistics for Financial Analysis) · DataScientest (Python).',
        ],
        tags: ['MEng 2026', 'AMF', 'TOEIC 850', 'Hull (read in full)'],
      },
      {
        id: 'point-bpce',
        period: 'Apr – Aug 2025',
        badge: 'BPCE',
        badgeClass: 'is-bpce',
        place: 'Groupe BPCE (RPNB) · Paris',
        role: 'Data & Risk Analyst',
        points: [
          'Automated Solvency II regulatory reporting (Python / SQL) and trained end-users.',
          'Built a validated risk database (SQLite / SQLAlchemy) fed with Bloomberg data (bond yields, European real-estate indices).',
          'Produced Group Risk Committee dashboards and a live Power BI prototype.',
        ],
        tags: ['Python', 'SQLAlchemy', 'Bloomberg', 'Solvency II', 'Power BI'],
      },
      {
        id: 'point-bnp',
        period: 'Feb – Aug 2026',
        badge: 'BNP',
        badgeClass: 'is-bnp',
        place: 'BNP Paribas · Paris',
        role: 'ALMT Resources Management Officer (End-of-Studies Internship)',
        points: [
          'Replaced a paid external tool with a Python desktop app built from scratch: intra-group repricing and market-deviation control (20 bps tolerance).',
          'Weekly OCI monitoring of the liquidity buffer (rate & spread sensitivities), reconciled with Middle Office / BPMiX.',
          'Automated transfer-pricing audit via Bloomberg (BQL) — all tests passed — and industrialised the Power BI resources dashboard (RWA, OCI, HQLA, LCR, NSFR, G-SIB).',
        ],
        tags: ['ALM Treasury', 'Bloomberg BQL', 'Python', 'LCR / NSFR', 'Power BI'],
      },
      {
        id: 'point-mandify',
        period: 'Sep 2025 – Nov 2026',
        badge: 'MDF',
        badgeClass: 'is-mandify',
        place: 'Mandify · Paris',
        role: 'Forward Deployed Engineer (Study Project)',
        points: [
          'AI systems designed and deployed for estate-agent clients: ElevenLabs voice agent, 11 n8n workflows generated from Python, Claude API & Supabase.',
          'Multi-agent assistant built on Claude Code & MCP: 5 specialised AI agents, 30 reusable skills and paid-API guardrails.',
          'Solo end-to-end commercial cycle (cold outreach, discovery, closing, onboarding, weekly reporting) — first client: €40k revenue.',
        ],
        tags: ['B2B Sales', 'Claude Code / MCP', 'n8n / Python', '€40k rev.'],
      },
      {
        id: 'point-qrt',
        period: 'Nov 2026',
        badge: 'QRT',
        badgeClass: 'is-qrt',
        place: 'QRT × ENS Data Challenge · Paris',
        role: 'Quant Challenge — Asset Allocation Forecasting (Top 1%)',
        points: [
          '14th of 1,900+ participants (Top 1%), 80.9% directional accuracy across 527k market rows (4 Asian exchanges, masked dates recovered).',
          'Adaptive portfolio-weight reconstruction from public equity prices, purged block cross-validation and ensemble residual corrector in Python.',
          'Available January 2027 — Paris, London, Geneva, Luxembourg (Analyst, Graduate, VIE).',
        ],
        tags: ['14th / 1,900+', 'Top 1%', '80.9% accuracy', 'Marathon 3h55'],
        showLinks: true,
      },
    ],
    works: {
      title: 'Works',
      subtitle: 'Click any row to inspect details',
      hint: 'KEEP SCROLLING',
      close: 'Close',
      visitLinkedin: 'View LinkedIn',
      categories: [
        {
          no: '01',
          title: 'ALM & Rates',
          tagline: 'BNP Paribas · ALMT Resources Management',
          cover: './works/covers/alm.jpg',
          footLabel: 'Stack',
          footText: 'Python (pandas, NumPy, tkinter) · Bloomberg BQL · Power BI · Alteryx · R2.0 · Onca',
          items: [
            {
              slug: 'bnp-pricing',
              name: 'Regulatory Intra-Group Pricing Control (Python)',
              metric: '20 bps check',
              tags: ['Tool retired', 'Desktop App'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Standalone Python application built from scratch to retire an external licensed tool.',
              badges: ['Python', 'pandas / NumPy', 'tkinter', '20 bps tolerance', 'Cost savings'],
              sections: [
                {
                  heading: 'The Challenge',
                  paragraphs: [
                    'Regulatory intra-group transfer-pricing checks (Loan & Deposit) relied on an external paid software license that was rigid and costly.',
                  ],
                },
                {
                  heading: 'What I Built',
                  bullets: [
                    'Built a complete Python application with a graphical interface (tkinter) used directly by the ALMT team.',
                    'Automated monthly Loan & Deposit file consolidation and ALMT reference-data joins.',
                    'Reconstructed intra-group pricing and flagged every deal deviating more than 20 bps from market levels.',
                  ],
                },
                {
                  heading: 'Outcome',
                  quote:
                    'The paid vendor software was retired in favour of the internal Python tool — faster, transparent, and zero license cost.',
                },
              ],
            },
            {
              slug: 'bnp-oci',
              name: 'Weekly Liquidity Buffer OCI Monitoring',
              metric: 'Weekly',
              tags: ['Rates & Spread', 'Middle Office'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Rate and spread sensitivity tracking across Group HQLA bond portfolios.',
              badges: ['OCI', 'IR Sensitivity', 'Spread Risk', 'BPMiX', 'Middle Office'],
              sections: [
                {
                  heading: 'Balance-Sheet Context',
                  paragraphs: [
                    'High-Quality Liquid Assets held in the liquidity buffer drive OCI volatility whenever yields or credit spreads move.',
                  ],
                },
                {
                  heading: 'Contribution',
                  bullets: [
                    'Tracked weekly rate and spread sensitivities of bond portfolios.',
                    'Improved figure reliability and reconciled positions with Middle Office and BPMiX.',
                    'Built firsthand intuition for bank and insurance treasurers’ balance-sheet constraints — directly transferable to Rates & Credit Sales.',
                  ],
                },
              ],
            },
            {
              slug: 'bnp-bql',
              name: 'Transfer-Pricing Audit via Bloomberg BQL',
              metric: 'All tests passed',
              tags: ['Bloomberg BQL', 'Tax Audit'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Automated market-data ingestion for the annual report submitted to tax authorities.',
              badges: ['Bloomberg BQL', 'Transfer Pricing', 'Excel', 'Audit'],
              sections: [
                {
                  heading: 'Execution',
                  bullets: [
                    'Reengineered the annual transfer-pricing audit workbook.',
                    'Automated live and historical market-data retrieval using a Bloomberg Query Language (BQL) formula.',
                    'Authored the annual report for tax authorities — every audit test passed.',
                  ],
                },
              ],
            },
            {
              slug: 'bnp-powerbi',
              name: 'Group Resources Power BI Dashboard',
              metric: '6 KPIs',
              tags: ['Power BI', 'RWA · LCR · NSFR'],
              kicker: 'BNP Paribas · ALMT · 2026',
              subtitle: 'Team-wide rollout on Power BI Report Server tracking core prudential metrics.',
              badges: ['Power BI', 'RWA', 'OCI', 'HQLA', 'LCR / NSFR', 'G-SIB'],
              sections: [
                {
                  heading: 'Rollout',
                  paragraphs: [
                    'Industrialised and deployed a unified dashboard covering RWA, OCI, HQLA, LCR, NSFR, and G-SIB indicators across the ALMT team via Power BI Report Server.',
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '02',
          title: 'Quant Challenge',
          tagline: 'QRT × ENS · Challenge Data',
          cover: './works/covers/qrt.jpg',
          footLabel: 'Methodology',
          footText: 'Time series · Purged block cross-validation · Adaptive kernels · Gradient Boosting · Python',
          items: [
            {
              slug: 'qrt-ranking',
              name: 'Asset Allocation Performance Forecasting',
              metric: '14th / 1,900+',
              tags: ['Top 1%', '80.9% accuracy'],
              kicker: 'QRT × ENS Data Challenge · Nov 2026',
              subtitle: 'Predicting next-session directional returns for hidden multi-stock allocations.',
              badges: ['14th / 1,900+', 'Top 1%', '80.9% accuracy', '527k rows', 'Python'],
              sections: [
                {
                  heading: 'The Problem',
                  paragraphs: [
                    'Across 527,073 training rows (2005–2015) and 31,870 test rows (2016–2025), predict whether a hidden-weight equity allocation will post a positive or negative return on the next trading day, with dates masked.',
                  ],
                },
                {
                  heading: 'Scientific Approach',
                  bullets: [
                    'Explored cross-allocation structure to identify the 4 underlying exchanges (Tokyo, Hong Kong, Seoul, Shanghai).',
                    'Reconstructed the masked chronological ordering of trading sessions.',
                    'Estimated time-varying portfolio weights against public market prices with strict purged block validation.',
                  ],
                },
                {
                  heading: 'Result',
                  quote: 'Public leaderboard score of 0.8094 — ranked 14th out of 1,900+ competitors (Top 1%).',
                },
              ],
            },
            {
              slug: 'qrt-structure',
              name: '4-Exchange Discovery & Masked Timeline Mapping',
              metric: '527k rows',
              tags: ['Tokyo · HK · Seoul · Shanghai'],
              kicker: 'QRT × ENS · Data Forensics',
              subtitle: 'Reverse-engineering hidden market calendars and allocation families.',
              badges: ['Data Forensics', 'NumPy', 'Market Calendars'],
              sections: [
                {
                  heading: 'Key Findings',
                  bullets: [
                    'Identified 70 core allocation recipes mirrored across 4 Asian equity exchanges.',
                    'Aligned exchange-specific holiday calendars to recover exact session ordering.',
                    'Built a leak-free local benchmark tightly correlated with the live leaderboard.',
                  ],
                },
              ],
            },
            {
              slug: 'qrt-model',
              name: 'Adaptive Reconstruction & Ensemble Corrector',
              metric: '+2.11 pts',
              tags: ['Adaptive Kernels', 'HGB'],
              kicker: 'QRT × ENS · Modelling',
              subtitle: 'Universe curation, per-allocation LOO regularisation, and residual correction.',
              badges: ['Kernel Models', 'HistGradientBoosting', 'LOO CV', 'Python'],
              sections: [
                {
                  heading: 'Precision Engineering',
                  bullets: [
                    'Integrated historical delisted equities to remove survivorship bias on KOSPI.',
                    'Per-allocation Leave-One-Out regularisation tuned across 6 purged time blocks.',
                    'Blended multi-horizon estimators with a gradient-boosted residual corrector.',
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '03',
          title: 'Risk & Data',
          tagline: 'Groupe BPCE (RPNB) · Group Risk',
          cover: './works/covers/risk.jpg',
          footLabel: 'Stack',
          footText: 'Python (pandas, SQLAlchemy, openpyxl) · SQL · Bloomberg · Power BI · Excel',
          items: [
            {
              slug: 'bpce-s2',
              name: 'Solvency II Regulatory Reporting Automation',
              metric: 'Python / SQL',
              tags: ['Production', 'Team trained'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Replaced repetitive manual reporting steps with a reliable, documented pipeline.',
              badges: ['Solvency II', 'Python', 'SQL', 'User Training'],
              sections: [
                {
                  heading: 'Delivery',
                  bullets: [
                    'Designed and shipped a Python/SQL automation tool for Solvency II reporting.',
                    'Reduced manual operational risk on regulatory submissions.',
                    'Trained end-users directly so the team operated the tool independently.',
                  ],
                },
              ],
            },
            {
              slug: 'bpce-db',
              name: 'Bloomberg-Fed Risk Database',
              metric: 'SQLAlchemy',
              tags: ['Bond Yields', 'Real Estate'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Structured storage and automated validation of market-risk series.',
              badges: ['SQLite', 'SQLAlchemy', 'Bloomberg', 'Validation Pipeline'],
              sections: [
                {
                  heading: 'Architecture',
                  bullets: [
                    'Built a SQLite/SQLAlchemy database storing bond yields and European real-estate indices sourced from Bloomberg.',
                    'Implemented automated data-quality checks prior to ingestion.',
                  ],
                },
              ],
            },
            {
              slug: 'bpce-comite',
              name: 'Group Risk Committee Materials',
              metric: 'Executive',
              tags: ['Regulatory Ratios', 'Power BI'],
              kicker: 'Groupe BPCE · RPNB · 2025',
              subtitle: 'Executive-ready regulatory ratio monitoring and interactive Power BI prototype.',
              badges: ['Risk Committee', 'Power BI', 'Excel', 'Governance'],
              sections: [
                {
                  heading: 'Deliverables',
                  bullets: [
                    'Built an automated Excel regulatory-ratio dashboard for the Group Risk Committee.',
                    'Created a Power BI prototype connected directly to the internal risk database.',
                  ],
                },
              ],
            },
          ],
        },
        {
          no: '04',
          title: 'AI & Client Delivery',
          tagline: 'Mandify · Study Project (2025–2026)',
          cover: './works/covers/ai.jpg',
          footLabel: 'What It Proves',
          footText: 'Listening before pitching, shipping fast in Python/AI, handling objections, and delivering value',
          items: [
            {
              slug: 'mandify-voice',
              name: 'AI Pipeline & Voice Qualification Agent',
              metric: '11 workflows',
              tags: ['n8n', 'Claude API', 'Supabase'],
              kicker: 'Mandify · Study Project · 2025–2026',
              subtitle: 'End-to-end automated phone qualification and CRM workflow deployed in production.',
              badges: ['Python', '11 n8n workflows', 'Claude API', 'ElevenLabs', 'Supabase'],
              sections: [
                {
                  heading: 'Production Stack',
                  bullets: [
                    '11 n8n workflows programmatically generated from Python, backed by Supabase.',
                    'ElevenLabs voice agent qualifying home sellers by phone, coupled with Claude (Anthropic API) structured extraction.',
                    'Tested end to end with a live client.',
                  ],
                },
              ],
            },
            {
              slug: 'mandify-agents',
              name: 'Multi-Agent System on Claude Code & MCP',
              metric: '5 AI agents',
              tags: ['30 skills', 'API Guardrails'],
              kicker: 'Mandify · Agentic Engineering',
              subtitle: 'Role-based sub-agents wired into CRM, email, calendar, and browser workflows.',
              badges: ['Claude Code', 'MCP', '5 sub-agents', '30 skills', 'Guardrails'],
              sections: [
                {
                  heading: 'Architecture',
                  bullets: [
                    '5 specialised sub-agents with automatic routing, 30 reusable skills, and 5 safety hooks (including a paid-API guardrail).',
                    'Connected via MCP to Supabase, Gmail, Google Calendar, and Chrome.',
                  ],
                },
              ],
            },
            {
              slug: 'mandify-sales',
              name: 'Solo End-to-End Commercial Execution',
              metric: '€40k rev.',
              tags: ['Prospecting', 'Discovery', 'Closing'],
              kicker: 'Mandify · Sales Execution',
              subtitle: 'From cold outreach to discovery, tailored proposal, signature, and weekly follow-up.',
              badges: ['Cold Outreach', 'Client Discovery', 'Closing', 'Onboarding', '€40k'],
              sections: [
                {
                  heading: 'Field-Tested Sales Rigor',
                  paragraphs: [
                    'Run alongside my engineering degree until graduation, this project taught me how to prospect systematically, listen to decision-makers before proposing, handle objections live, and deliver measurable outcomes.',
                  ],
                },
                {
                  heading: 'Bridge to Markets Sales',
                  quote:
                    'It taught me to listen before I pitch — now I am bringing that client drive together with my ALM & fixed-income background to a CIB sales desk.',
                },
              ],
            },
          ],
        },
        {
          no: '05',
          title: 'Hull 10e · 37 Projects',
          tagline: 'Options, Futures & Derivatives · Real Data',
          cover: './hull-charts/ch32.png',
          footLabel: 'Real Data Sources',
          footText: 'FRED (32 series 2020–Dec 2026) · U.S. Treasury 1M–30Y · Open-Meteo Paris · 37 verified Python scripts',
          items: [
            {
              slug: 'hull-block-1',
              name: 'Ch. 01–09 · Futures, Yield Curve, Swaps & XVA',
              metric: '9 projects',
              tags: ['US Treasury', 'Jet Fuel', 'CVA/FVA'],
              kicker: 'Hull 10e · Block 1 (Ch. 01–09) · Python',
              subtitle: 'FX hedging, airline jet-fuel cross-hedge, zero-curve bootstrap, CTD futures, 5Y IRS, 2007 CDO waterfall & XVA on real data.',
              badges: ['Ch. 01–09', 'US Treasury 12/03/2026', 'FRED', 'Bootstrap', 'XVA / CVA'],
              hullRange: [1, 9],
              chartImg: './hull-charts/ch04.png',
              sections: [
                {
                  heading: 'What This Block Demonstrates',
                  paragraphs: [
                    'Every chapter of Hull’s Rates, Futures & Swaps foundation coded from first principles in Python and executed on dated market data (US Treasury 1M–30Y, FRED SOFR / €STR / Jet Fuel / Heating Oil / ICE BofA OAS).',
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-2',
              name: 'Ch. 10–21 · Options, BSM, Greeks, Smile & PDE',
              metric: '12 projects',
              tags: ['Delta-Hedge', 'SABR', 'Crank-Nicolson'],
              kicker: 'Hull 10e · Block 2 (Ch. 10–21) · Python',
              subtitle: 'Real S&P 500 delta-hedging backtest, Put-Call parity, CRR trees, SABR skew, Breeden-Litzenberger density & PDE/MC benchmark.',
              badges: ['Ch. 10–21', 'BSM PDE', 'Delta-Hedging', 'SABR Skew', 'Crank-Nicolson'],
              hullRange: [10, 21],
              chartImg: './hull-charts/ch19.png',
              sections: [
                {
                  heading: 'What This Block Demonstrates',
                  paragraphs: [
                    'From machine-precision BSM PDE verification to real S&P 500 dynamic delta-hedging backtests with Gamma-Theta P&L attribution and risk-neutral crash probability extraction.',
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-3',
              name: 'Ch. 22–28 · FRTB VaR/ES, GARCH, Credit & Exotics',
              metric: '7 projects',
              tags: ['FRTB 97.5%', 'CDS/CDO', 'Heston/LSM'],
              kicker: 'Hull 10e · Block 3 (Ch. 22–28) · Python',
              subtitle: 'Multi-asset VaR/ES, GARCH(1,1) MLE, real AA→CCC OAS ladder, CDS/CDO copula, Phoenix Autocall, Heston & Margrabe.',
              badges: ['Ch. 22–28', 'VaR & ES FRTB', 'GARCH(1,1)', 'CDS / CS01', 'Autocall & Heston'],
              hullRange: [22, 28],
              chartImg: './hull-charts/ch25.png',
              sections: [
                {
                  heading: 'What This Block Demonstrates',
                  paragraphs: [
                    'Full market & credit risk modelling on 2020–2026 FRED datasets: Basel VaR backtesting, GARCH MLE volatility forecasting, real OAS credit spreads, and exotic structuring.',
                  ],
                },
              ],
            },
            {
              slug: 'hull-block-4',
              name: 'Ch. 29–37 · Rates Models, Weather, Real Options & Crises',
              metric: '9 projects',
              tags: ['Hull-White 1F', 'US PCA', 'Paris HDD'],
              kicker: 'Hull 10e · Block 4 (Ch. 29–37) · Python',
              subtitle: 'Black-76 Caps/Swaptions, Nikkei Quanto, Vasicek/CIR, exact Hull-White 1F tree (10⁻¹⁶ fit), 3-factor PCA, real Paris HDD & LTCM.',
              badges: ['Ch. 29–37', 'Hull-White 1F', 'Multi-Curve', 'Nikkei Quanto', 'Paris HDD'],
              hullRange: [29, 37],
              chartImg: './hull-charts/ch33.png',
              sections: [
                {
                  heading: 'What This Block Demonstrates',
                  paragraphs: [
                    'Mastery of no-arbitrage term-structure models (exact Hull-White 1F trinomial tree, 3-factor US Treasury PCA), real Paris weather HDD derivatives, and quantitative anatomy of Metallgesellschaft & LTCM.',
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
};
