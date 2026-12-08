const treasury = { name: 'Réserve fédérale · FRED DGS10', url: 'https://fred.stlouisfed.org/series/DGS10' };
const tsp = { name: 'Thrift Savings Plan · prix du C Fund (copie TSPfolio)', url: 'https://www.tspfolio.com/media/md/prices/tsp-share-prices.csv' };
const fundContext = ['Ce que suit le C Fund',
  'Le C Fund est un fonds du régime d’épargne-retraite des agents fédéraux américains. Il suit les grandes sociétés cotées aux États-Unis à travers le S&P 500. La courbe représente le prix d’une part du fonds, en dollars.',
  'https://www.tsp.gov/funds-individual/c-fund/'];
const treasuryContext = ['Ce que mesure le taux à dix ans',
  'Cette série mesure le rendement de référence auquel l’État américain emprunte à dix ans. Quand des investisseurs achètent davantage d’obligations déjà émises à taux fixe, leur prix monte et leur rendement baisse. Dans le jeu, tu prévois la variation du rendement en points de base.',
  'https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics/'];

function fromSeries({ values, metric = 'percent', ...episode }) {
  const series = values.trim().split('\n').map((line) => {
    const [date, value] = line.trim().split(' ');
    return { date, value: Number(value) };
  });
  const cut = series.findIndex((point) => point.date === episode.cutoff);
  const base = series[cut].value;
  const variation = (value) => metric === 'basisPoints'
    ? Math.round((value - base) * 100)
    : 100 * (value / base - 1);
  return {
    ...episode, metric, series,
    before: series.slice(0, cut + 1).map(({ value }) => variation(value)),
    after: series.slice(cut + 1, cut + 6).map(({ value }) => variation(value)),
    lastMove: metric === 'basisPoints' ? Math.round((base - series[cut - 1].value) * 100)
      : 100 * (base / series[cut - 1].value - 1),
  };
}

export const episodes = [
  {
    id: 'tarifs-2025', caseTitle: 'Le choc des droits de douane', company: 'C Fund · Actions américaines', sector: 'Actions · Droits de douane',
    cutoff: '2025-04-04', publicationDay: '2026-12-08', source: tsp, context: fundContext,
    values: `
      2025-03-20 89.7412
      2025-03-21 89.8175
      2025-03-24 91.4028
      2025-03-25 91.5499
      2025-03-26 90.5283
      2025-03-27 90.2289
      2025-03-28 88.4507
      2025-03-31 88.9501
      2025-04-01 89.2888
      2025-04-02 89.8916
      2025-04-03 85.5462
      2025-04-04 80.4469
      2025-04-07 80.2606
      2025-04-08 79.0001
      2025-04-09 86.5182
      2025-04-10 83.5381
      2025-04-11 85.0509
    `,
    clues: [
      ['Maison-Blanche', '2025-04-02', 'Washington annonce de nouveaux droits de douane',
        'Le décret prévoit un taux de base de 10 % et des taux plus élevés pour certains partenaires commerciaux. Pour les entreprises qui importent, le coût des composants ou des produits finis peut augmenter. L’effet sur leurs marges dépend de leur capacité à absorber ce coût ou à le répercuter sur les clients.',
        'https://www.whitehouse.gov/presidential-actions/2025/04/regulating-imports-with-a-reciprocal-tariff-to-rectify-trade-practices-that-contribute-to-large-and-persistent-annual-united-states-goods-trade-deficits/', 'Droits de douane'],
      ['Bureau of Labor Statistics', '2025-04-04', 'L’emploi américain progresse en mars',
        'La première estimation recense 228 000 emplois non agricoles créés en mars. Ces embauches donnent un signal sur l’activité américaine avant l’entrée en vigueur des droits de douane. Elles servent de point de comparaison pour les chiffres des mois suivants.',
        'https://www.bls.gov/news.release/archives/empsit_04042025.htm', 'Emploi américain'],
    ],
    explanation: 'Le fonds a continué à reculer pendant deux séances avant de rebondir le 9 avril. Cette date coïncide avec l’annonce d’une suspension de certains droits de douane.',
    afterSource: { name: 'Maison-Blanche · décision du 9 avril', url: 'https://www.whitehouse.gov/presidential-actions/2025/04/modifying-reciprocal-tariff-rates-to-reflect-trading-partner-retaliation-and-alignment/' },
  },
  {
    id: 'svb-2023', caseTitle: 'La chute de Silicon Valley Bank', company: 'Taux américain à 10 ans', sector: 'Obligations · Crise bancaire',
    cutoff: '2023-03-13', metric: 'basisPoints', source: treasury, context: treasuryContext,
    values: `
      2023-02-24 3.95
      2023-02-27 3.92
      2023-02-28 3.92
      2023-03-01 4.01
      2023-03-02 4.08
      2023-03-03 3.97
      2023-03-06 3.98
      2023-03-07 3.97
      2023-03-08 3.98
      2023-03-09 3.93
      2023-03-10 3.70
      2023-03-13 3.55
      2023-03-14 3.64
      2023-03-15 3.51
      2023-03-16 3.56
      2023-03-17 3.39
      2023-03-20 3.47
    `,
    clues: [
      ['Trésor américain, Fed et FDIC', '2023-03-12', 'Les autorités protègent les dépôts de SVB',
        'Le communiqué garantit aux déposants de Silicon Valley Bank l’accès à leurs fonds à partir du lundi 13 mars. Une mesure analogue s’applique à Signature Bank. La protection des dépôts vise à réduire le risque que les clients d’autres banques se précipitent pour retirer leur argent.',
        'https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm', 'Dépôts bancaires'],
      ['Réserve fédérale', '2023-03-12', 'Un programme de financement d’urgence est annoncé',
        'La Fed annonce des prêts allant jusqu’à un an aux établissements éligibles. Les banques peuvent notamment donner certaines obligations en garantie. Elles peuvent ainsi obtenir des liquidités pour honorer des retraits sans vendre immédiatement ces titres.',
        'https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312a.htm', 'Prêts d’urgence'],
    ],
    explanation: 'Après le 13 mars, le taux a d’abord remonté, puis est passé sous sa valeur de départ. Le pari porte sur le rendement du Trésor américain.',
  },
  {
    id: 'brexit-2016', caseTitle: 'La livre face au Brexit', company: 'Euro / Livre sterling', sector: 'Devises · Brexit',
    cutoff: '2016-06-24',
    context: ['Comment lire l’euro face à la livre',
      'Le taux de référence publié par la BCE indique combien de livres sterling valent un euro. Si la courbe monte, un euro permet d’acheter davantage de livres. Le référendum britannique touche directement les anticipations sur les échanges et l’économie du Royaume-Uni.',
      'https://data.ecb.europa.eu/methodology/exchange-rates'],
    source: { name: 'BCE · taux de référence GBP par EUR (CSV)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.GBP.EUR.SP00.A?startPeriod=2016-06-07&endPeriod=2016-07-04&format=csvdata' },
    values: `
      2016-06-09 0.78438
      2016-06-10 0.7848
      2016-06-13 0.79515
      2016-06-14 0.79478
      2016-06-15 0.79158
      2016-06-16 0.79033
      2016-06-17 0.7877
      2016-06-20 0.77375
      2016-06-21 0.76755
      2016-06-22 0.76793
      2016-06-23 0.76595
      2016-06-24 0.8075
      2016-06-27 0.834
      2016-06-28 0.8272
      2016-06-29 0.8255
      2016-06-30 0.8265
      2016-07-01 0.8383
    `,
    clues: [
      ['Gouvernement britannique', '2016-06-24', 'Le Royaume-Uni vote pour quitter l’Union européenne',
        'David Cameron reconnaît le résultat du référendum et annonce qu’un nouveau Premier ministre prendra le relais pour les négociations. L’annonce donne une direction politique, et les modalités de la sortie restent à définir. Les investisseurs doivent encore évaluer les effets possibles sur le commerce et les investissements.',
        'https://www.gov.uk/government/speeches/eu-referendum-outcome-pm-statement-24-june-2016.fr', 'Référendum'],
      ['Banque d’Angleterre', '2016-06-24', 'La banque centrale se prépare aux tensions de marché',
        'Le gouverneur indique que la Banque d’Angleterre peut apporter des liquidités supplémentaires si nécessaire. Cette disponibilité vise à soutenir le fonctionnement des banques et des marchés. Pour lire l’indice, distingue cette mesure de soutien des incertitudes sur les futures relations commerciales.',
        'https://www.bankofengland.co.uk/news/2016/june/statement-from-the-governor-of-the-boe-following-the-eu-referendum-result', 'Réaction de la banque centrale'],
    ],
    explanation: 'La BCE publiait le nombre de livres pour un euro. La hausse de cette série signifie que la livre a perdu de la valeur face à l’euro sur la période du pari.',
  },
  {
    id: 'covid-2020', caseTitle: 'La Bourse au début de la pandémie', company: 'C Fund · Actions américaines', sector: 'Actions · Pandémie',
    cutoff: '2020-03-23', source: tsp, context: fundContext,
    values: `
      2020-03-06 43.6277
      2020-03-09 40.3189
      2020-03-10 42.3071
      2020-03-11 40.2436
      2020-03-12 36.4219
      2020-03-13 39.8121
      2020-03-16 35.0453
      2020-03-17 37.1328
      2020-03-18 35.2184
      2020-03-19 35.3794
      2020-03-20 33.8515
      2020-03-23 32.8598
      2020-03-24 35.9488
      2020-03-25 36.3637
      2020-03-26 38.6309
      2020-03-27 37.3302
      2020-03-30 38.5882
    `,
    clues: [
      ['Organisation mondiale de la santé', '2020-03-11', 'L’OMS qualifie le Covid-19 de pandémie',
        'L’OMS constate une propagation rapide dans de nombreux pays et appelle les gouvernements à agir. À l’échelle d’un fonds d’actions diversifié, la question est de savoir combien d’entreprises pourraient voir leurs ventes ou leur activité interrompues. La durée du choc reste alors incertaine.',
        'https://www.who.int/news-room/speeches/item/who-director-general-s-opening-remarks-at-the-media-briefing-on-covid-19---11-march-2020', 'Annonce de l’OMS'],
      ['Federal Register', '2020-03-18', 'Les États-Unis déclarent l’urgence nationale',
        'La proclamation signée le 13 mars active des pouvoirs d’urgence pour répondre à la crise sanitaire. Publiée le 18 mars, elle permet notamment d’adapter temporairement certaines règles du système de santé. Elle donne une mesure de la réponse publique alors que l’ampleur économique de la crise reste inconnue.',
        'https://www.govinfo.gov/content/pkg/FR-2020-03-18/html/2020-05794.htm', 'Urgence nationale'],
      ['Réserve fédérale', '2020-03-23', 'La Fed élargit ses mesures de soutien',
        'La Fed annonce des achats de titres du Trésor et d’autres mesures destinées à soutenir le crédit. L’objectif est que les ménages et les entreprises puissent continuer à se financer pendant la crise. Pour le pari, c’est un signal de soutien financier alors que la situation sanitaire demeure difficile.',
        'https://www.federalreserve.gov/newsevents/pressreleases/monetary20200323b.htm', 'Soutien de la Fed'],
    ],
    explanation: 'Le fonds d’actions a rebondi dès la séance suivante. Malgré un nouveau recul le 27 mars, il a terminé les cinq séances au-dessus de son niveau du 23 mars.',
  },
  {
    id: 'fed-2022', caseTitle: 'La Fed accélère la hausse des taux', company: 'Taux américain à 10 ans', sector: 'Obligations · Politique monétaire',
    cutoff: '2022-09-21', metric: 'basisPoints', source: treasury, context: treasuryContext,
    values: `
      2022-09-06 3.33
      2022-09-07 3.27
      2022-09-08 3.29
      2022-09-09 3.33
      2022-09-12 3.37
      2022-09-13 3.42
      2022-09-14 3.41
      2022-09-15 3.45
      2022-09-16 3.45
      2022-09-19 3.49
      2022-09-20 3.57
      2022-09-21 3.51
      2022-09-22 3.70
      2022-09-23 3.69
      2022-09-26 3.88
      2022-09-27 3.97
      2022-09-28 3.72
    `,
    clues: [
      ['Bureau of Labor Statistics', '2022-09-13', 'L’inflation américaine atteint 8,3 % sur un an',
        'L’estimation publiée pour août se situe à 8,3 % sur un an. Hors alimentation et énergie, les prix ont aussi augmenté de 0,6 % sur le mois. La persistance de cette inflation peut peser sur les attentes de baisse rapide des taux.',
        'https://www.bls.gov/news.release/archives/cpi_09132022.htm', 'Inflation'],
      ['Réserve fédérale', '2022-09-21', 'La Fed relève son taux directeur',
        'La fourchette du taux directeur passe à 3–3,25 %. La Fed indique que d’autres hausses devraient suivre. Le taux à dix ans réagit à ce que le marché anticipe pour les années à venir, au-delà de la décision du jour.',
        'https://www.federalreserve.gov/newsevents/pressreleases/monetary20220921a.htm', 'Décision de taux'],
      ['Réserve fédérale', '2022-09-21', 'Les projections de taux remontent',
        'La projection médiane du taux directeur pour fin 2022 passe de 3,4 % en juin à 4,4 % en septembre. Elle synthétise les projections des responsables de la Fed à la date de la réunion. Pour le pari, compare la nouvelle trajectoire à ce que le marché pouvait déjà avoir intégré.',
        'https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20220921.htm', 'Projections de la Fed'],
    ],
    explanation: 'Le rendement à dix ans a monté après la réunion et atteint 3,97 % le 27 septembre. Il a ensuite reflué en partie à la cinquième observation.',
  },
  {
    id: 'bce-2022', caseTitle: 'L’euro à l’épreuve des taux', company: 'Euro / Dollar américain', sector: 'Devises · Politique monétaire',
    cutoff: '2022-09-09',
    context: ['Comment lire l’euro face au dollar',
      'La BCE publie un taux de référence qui indique combien de dollars valent un euro. Si la courbe monte, l’euro s’apprécie face au dollar. Les annonces de la BCE et de la Fed peuvent déplacer cette paire en modifiant les attentes de taux des deux côtés de l’Atlantique.',
      'https://data.ecb.europa.eu/methodology/exchange-rates'],
    source: { name: 'BCE · taux de référence USD par EUR (CSV)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?startPeriod=2022-08-22&endPeriod=2022-09-19&format=csvdata' },
    values: `
      2022-08-25 0.997
      2022-08-26 1.0007
      2022-08-29 0.9986
      2022-08-30 1.0034
      2022-08-31 1
      2022-09-01 1.0004
      2022-09-02 0.9993
      2022-09-05 0.992
      2022-09-06 0.9928
      2022-09-07 0.9885
      2022-09-08 1.0009
      2022-09-09 1.0049
      2022-09-12 1.0155
      2022-09-13 1.0175
      2022-09-14 0.999
      2022-09-15 0.9992
      2022-09-16 0.9954
    `,
    clues: [
      ['Eurostat', '2022-08-31', 'L’inflation en zone euro accélère',
        'L’estimation rapide d’août indique 9,1 % sur un an, contre 8,9 % en juillet. Cette accélération donne aux investisseurs une raison d’anticiper des hausses de taux en Europe. Elle peut aussi fragiliser la consommation en réduisant le pouvoir d’achat.',
        'https://ec.europa.eu/eurostat/documents/2995521/14675409/2-31082022-AP-EN.pdf/e4217618-3fbe-4f54-2a3a-21c72be44c53', 'Inflation en Europe'],
      ['BCE', '2022-09-08', 'La BCE relève ses taux de 75 points de base',
        'La BCE relève ses trois taux directeurs de 0,75 point de pourcentage. Elle prévoit aussi un ralentissement sensible en zone euro. Des taux plus élevés peuvent soutenir l’euro, tandis que des perspectives de croissance dégradées peuvent peser sur lui.',
        'https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2022/html/ecb.is220908~cd8363c58e.en.html', 'Décision de la BCE'],
    ],
    explanation: 'L’euro a d’abord progressé face au dollar. Le taux de référence de la BCE est ensuite repassé sous un dollar pour un euro.',
    afterSource: { name: 'Bureau of Labor Statistics · inflation américaine publiée le 13 septembre', url: 'https://www.bls.gov/news.release/archives/cpi_09132022.htm' },
  },
  {
    id: 'nvidia-deepseek', caseTitle: 'NVIDIA face à DeepSeek', company: 'NVIDIA · NVDA', sector: 'Actions · Semi-conducteurs',
    cutoff: '2025-01-27', currency: '$', archiveOnly: true,
    context: ['Ce que vend NVIDIA',
      'NVIDIA conçoit des processeurs graphiques, des systèmes de calcul et les logiciels qui les accompagnent. Ses puces servent aussi bien aux jeux vidéo qu’à l’entraînement et à l’utilisation de modèles d’IA dans les centres de données. Le pari se joue au moment où les investisseurs réévaluent la quantité de calcul nécessaire pour faire tourner ces modèles.',
      'https://blogs.nvidia.com/blog/ces-2025-jensen-huang/'],
    source: { name: 'Clôtures du Nasdaq · Yahoo Finance', url: 'https://finance.yahoo.com/quote/NVDA/history/?period1=1613687279&period2=1771453658' },
    values: `
      2025-01-08 140.11
      2025-01-10 135.91
      2025-01-13 133.23
      2025-01-14 131.76
      2025-01-15 136.24
      2025-01-16 133.57
      2025-01-17 137.71
      2025-01-21 140.83
      2025-01-22 147.07
      2025-01-23 147.22
      2025-01-24 142.62
      2025-01-27 118.42
      2025-01-28 128.99
      2025-01-29 123.70
      2025-01-30 124.65
      2025-01-31 120.07
      2025-02-03 116.66
    `,
    clues: [
      ['DeepSeek', '2025-01-22', 'DeepSeek publie les résultats de R1',
        'DeepSeek présente un modèle qui rivalise avec OpenAI o1 sur certaines tâches de raisonnement et publie aussi des versions plus petites. Des modèles plus efficaces pourraient réduire les besoins en puces pour une tâche donnée. S’ils deviennent moins chers à utiliser, ils pourraient aussi être déployés plus largement.',
        'https://arxiv.org/abs/2501.12948v1', 'DeepSeek-R1'],
      ['NVIDIA', '2025-01-06', 'NVIDIA mise aussi sur l’IA qui tourne sur un PC',
        'Au CES, NVIDIA présente des modèles conçus pour les ordinateurs équipés de ses puces RTX. Le groupe explique que les nouvelles RTX 50 peuvent exécuter certains modèles avec moins de mémoire. C’est un exemple de la façon dont NVIDIA cherche à vendre ses puces aussi quand le calcul s’effectue directement sur un PC.',
        'https://nvidianews.nvidia.com/news/nvidia-launches-ai-foundation-models-for-rtx-ai-pcs', 'Produits NVIDIA'],
    ],
    explanation: 'L’action a rebondi le lendemain du décrochage. Ce rebond s’est ensuite effacé, et la cinquième clôture est passée sous celle du 27 janvier.',
  },
  {
    id: 'anthropic-ipo', caseTitle: 'Anthropic entre en Bourse', company: 'Anthropic · ANT', sector: 'Actions · Introduction en Bourse',
    cutoff: '2026-11-20', currency: '$', archiveOnly: true,
    context: ['Ce que vend Anthropic',
      'Anthropic développe la famille de modèles d’IA Claude. L’entreprise vend l’accès à Claude via des abonnements et l’usage de ses modèles à des développeurs et à des entreprises. Une partie importante de son activité dépend de sa capacité à financer le calcul nécessaire à ces services.',
      'https://ipo.anthropic.com/documents/us/prospectus.pdf'],
    source: { name: 'Clôtures du Nasdaq · document déposé à la SEC', url: 'https://www.sec.gov/Archives/edgar/data/83246/000110465926133247/tm2630992d1_fwp.pdf#page=15' },
    values: `
      2026-11-19 97.17
      2026-11-20 88.91
      2026-11-23 87.64
      2026-11-24 81.91
      2026-11-25 82.79
      2026-11-27 91.88
      2026-11-30 106.45
    `,
    clues: [
      ['Anthropic', '2026-11-18', 'L’action est proposée à 83 $ lors de l’introduction',
        'Anthropic fixe à 83 $ le prix auquel les actions de classe A sont proposées lors de l’introduction. C’est le prix de l’offre avant le début des échanges sur le Nasdaq le 19 novembre. Il donne un repère pour comparer le prix proposé aux investisseurs et les premiers cours de marché.',
        'https://www.anthropic.com/news/anthropic-prices-initial-public-offering', 'Prix d’introduction'],
      ['Anthropic · prospectus préliminaire', '2026-11-10', 'Un placement auprès de partenaires est prévu en parallèle',
        'Le prospectus préliminaire décrit des engagements d’achat de plusieurs groupes technologiques. Ces partenaires participent à un placement d’actions de classe N mené en parallèle de l’introduction. Pour lire l’indice, distingue leur engagement de financement du prix que les investisseurs paient pour l’action cotée de classe A.',
        'https://ipo.anthropic.com/documents/us/prospectus.pdf', 'Investisseurs partenaires'],
    ],
    explanation: 'Le graphique commence à la première clôture cotée, le 19 novembre. Après le pari, le titre est d’abord passé sous le prix d’introduction, puis a rebondi.',
  },
  {
    id: 'schneider-data-centers', caseTitle: 'Schneider et les centres de données', company: 'Schneider Electric · SU', sector: 'Actions · Électrification et IA',
    cutoff: '2025-10-30', currency: '€', archiveOnly: true,
    context: ['Ce que vend Schneider Electric',
      'Schneider Electric vend des équipements et des logiciels de gestion de l’énergie et d’automatisation industrielle. Ses clients comprennent des usines, des bâtiments et des centres de données. Dans un centre de données, ses équipements servent notamment à distribuer l’électricité et à gérer le refroidissement.',
      'https://www.se.com/ww/en/assets/564/document/527554/release-Q3-revenues-2025.pdf'],
    source: { name: 'Euronext Paris · cours non ajustés', url: 'https://live.euronext.com/en/popout-page/getHistoricalPrice/FR0000121972-XPAR' },
    values: `
      2025-10-15 247.05
      2025-10-16 252.35
      2025-10-17 246.10
      2025-10-20 248.25
      2025-10-21 249.75
      2025-10-22 246.55
      2025-10-23 249.10
      2025-10-24 253.65
      2025-10-27 258.75
      2025-10-28 256.05
      2025-10-29 257.40
      2025-10-30 249.00
      2025-10-31 246.10
      2025-11-03 244.35
      2025-11-04 239.25
      2025-11-05 242.25
      2025-11-06 235.15
    `,
    clues: [
      ['Schneider Electric', '2025-10-30', 'Les ventes progressent grâce à la gestion de l’énergie',
        'Le groupe annonce une hausse de 9 % de ses ventes à périmètre et taux de change comparables. Les centres de données soutiennent la gestion de l’énergie, et les objectifs annuels sont confirmés. La publication montre où la demande est forte, tandis que les objectifs donnent un repère sur ce que la direction attend pour l’année entière.',
        'https://www.se.com/ww/en/assets/564/document/527554/release-Q3-revenues-2025.pdf', 'Résultats trimestriels'],
      ['Schneider Electric', '2025-10-28', 'Schneider travaille avec NVIDIA sur les centres de données IA',
        'Schneider explique comment il travaille avec NVIDIA et d’autres partenaires sur la conception de grands sites de calcul. Sa contribution concerne surtout l’alimentation électrique et le refroidissement. Le document éclaire son exposition aux investissements dans l’IA, au-delà des seules ventes de puces.',
        'https://blog.se.com/datacenter/2025/10/28/from-grid-to-chip-how-schneider-electric-and-nvidia-combine-investments-expertise-and-innovation-to-enable-ais-future/', 'Centres de données IA'],
    ],
    explanation: 'Malgré la croissance annoncée, l’action a clôturé en baisse le 30 octobre. Le recul s’est poursuivi sur la période du pari, avec un rebond intermédiaire.',
  },
  {
    id: 'lvmh-q1-2025', caseTitle: 'Le luxe à l’épreuve des résultats', company: 'LVMH · MC', sector: 'Actions · Luxe',
    cutoff: '2025-04-15', currency: '€', archiveOnly: true,
    context: ['Ce que vend LVMH',
      'LVMH réunit des maisons de luxe, dont Louis Vuitton et Dior dans la mode et la maroquinerie. Le groupe vend aussi des vins et spiritueux, des parfums, des montres et des bijoux. La mode et la maroquinerie constituent sa principale activité par le chiffre d’affaires, ce qui donne du poids aux chiffres de cette division.',
      'https://www.lvmh.com/en/publications/lvmh-achieves-a-solid-performance-despite-an-unfavorable-global-economic-environment'],
    source: { name: 'Euronext Paris · cours non ajustés', url: 'https://live.euronext.com/en/popout-page/getHistoricalPrice/FR0000121014-XPAR' },
    values: `
      2025-03-31 571.70
      2025-04-01 575.10
      2025-04-02 575.20
      2025-04-03 542.90
      2025-04-04 530.00
      2025-04-07 507.60
      2025-04-08 519.80
      2025-04-09 498.40
      2025-04-10 524.20
      2025-04-11 524.40
      2025-04-14 530.10
      2025-04-15 488.65
      2025-04-16 485.20
      2025-04-17 485.60
      2025-04-22 487.30
      2025-04-23 500.30
      2025-04-24 499.70
    `,
    clues: [
      ['LVMH', '2025-04-14', 'Le pôle Mode et Maroquinerie recule',
        'Le groupe annonce 20,3 milliards d’euros de ventes au premier trimestre. Le pôle Mode et Maroquinerie recule de 5 % à périmètre et taux de change constants. Ce chiffre aide à isoler l’évolution des ventes de l’effet des devises ou d’un changement dans la composition du groupe.',
        'https://www.lvmh.com/en/publications/lvmh-shows-good-resilience-in-the-first-quarter-of-2025', 'Ventes du trimestre'],
      ['Maison-Blanche', '2025-04-09', 'Washington modifie certains taux de droits de douane',
        'Le décret suspend temporairement les taux spécifiques pour de nombreux partenaires commerciaux et modifie les droits appliqués à la Chine. Pour un groupe qui produit et vend dans plusieurs pays, les droits à payer dépendent de l’origine des produits et du marché où ils sont vendus. L’effet peut varier d’une maison à l’autre.',
        'https://www.whitehouse.gov/presidential-actions/2025/04/modifying-reciprocal-tariff-rates-to-reflect-trading-partner-retaliation-and-alignment/', 'Droits de douane'],
    ],
    explanation: 'Après le décrochage du 15 avril, le titre a encore baissé à la séance suivante avant de remonter. Les jours de fermeture d’Euronext ne comptent pas dans les cinq séances.',
  },
  {
    id: "nvidia-resultats-2024", publicationDay: "2026-12-09", cutoff: "2024-05-23",
    caseTitle: "NVIDIA annonce son fractionnement", company: "NVIDIA · NVDA", sector: "Actions · Semi-conducteurs", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/NVDA/history/?period1=1715126400&period2=1717200000" },
    context: ["Comprendre NVIDIA", "NVIDIA conçoit des processeurs graphiques pour les jeux et le calcul intensif. Ses accélérateurs servent à entraîner et à faire tourner des modèles d’IA dans les centres de données.", "https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2025/"],
    values: `
      2024-05-08 90.4120
      2024-05-09 88.7470
      2024-05-10 89.8780
      2024-05-13 90.3990
      2024-05-14 91.3560
      2024-05-15 94.6300
      2024-05-16 94.3590
      2024-05-17 92.4790
      2024-05-20 94.7800
      2024-05-21 95.3860
      2024-05-22 94.9500
      2024-05-23 103.7990
      2024-05-24 106.4690
      2024-05-28 113.9010
      2024-05-29 114.8250
      2024-05-30 110.5000
      2024-05-31 109.6330
    `,
    clues: [
      ["NVIDIA", "2024-05-22", "Le calcul pour l’IA tire les ventes", "Les ventes de la division centres de données atteignent 22,6 milliards de dollars. Leur croissance sur un an montre à quel point cette division pèse dans le dossier.", "https://investor.nvidia.com/news/press-release-details/2024/NVIDIA-Announces-Financial-Results-for-First-Quarter-Fiscal-2025/", "Centres de données"],
      ["SEC", "2024-05-22", "Dix actions pour une", "NVIDIA prévoit de multiplier le nombre d’actions par dix. À lui seul, ce changement divise le prix unitaire par dix et laisse la valeur totale du placement identique.", "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000113/nvda-20240522.htm", "Fractionnement"],
    ],
    explanation: "La première séance clôture à +2,57 % par rapport au point de départ. La cinquième se termine à +5,62 %. Le fractionnement n’est entré en vigueur qu’en juin. Sur ces cinq séances, la hausse correspond à un changement de valorisation du titre.",
  },
  {
    id: "jpmorgan-marge-2024", publicationDay: "2026-12-10", cutoff: "2024-04-12",
    caseTitle: "JPMorgan et le prix de l’argent", company: "JPMorgan Chase · JPM", sector: "Actions · Banque", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/JPM/history/?period1=1711497600&period2=1713571200" },
    context: ["Comprendre JPMorgan Chase", "JPMorgan Chase collecte des dépôts, accorde des crédits et accompagne les entreprises sur les marchés. Les taux influencent à la fois ses revenus de prêts et le coût de ses financements.", "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2024/1st-quarter/6678012b-9242-492b-acd0-1473eabade3c.pdf#page=1"],
    values: `
      2024-03-27 199.5200
      2024-03-28 200.3000
      2024-04-01 198.9400
      2024-04-02 198.8600
      2024-04-03 198.3000
      2024-04-04 195.6500
      2024-04-05 197.4500
      2024-04-08 198.4800
      2024-04-09 197.1500
      2024-04-10 195.4700
      2024-04-11 195.4300
      2024-04-12 182.7900
      2024-04-15 182.8900
      2024-04-16 180.8000
      2024-04-17 180.0800
      2024-04-18 181.2500
      2024-04-19 185.8000
    `,
    clues: [
      ["JPMorgan Chase", "2024-04-12", "La banque publie son bénéfice trimestriel", "JPMorgan annonce un bénéfice net de 13,4 milliards de dollars. Les résultats regroupent plusieurs activités, dont le crédit, les services bancaires et les marchés.", "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2024/1st-quarter/6678012b-9242-492b-acd0-1473eabade3c.pdf#page=1", "Résultats"],
      ["JPMorgan Chase", "2024-04-12", "Le revenu d’intérêt donne un autre repère", "La présentation distingue le revenu d’intérêt des autres recettes. Ce chiffre reflète les intérêts encaissés sur les actifs et les intérêts payés sur le financement.", "https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/investor-relations/documents/quarterly-earnings/2024/1st-quarter/fa4917a5-ae5c-4b97-a30d-f07e726e1021.pdf", "Marge d’intérêt"],
    ],
    explanation: "La première séance clôture à +0,05 % par rapport au point de départ. La cinquième se termine à +1,65 %. Le rebond après la publication rappelle qu’une fenêtre de cinq séances peut donner un verdict différent de la première réaction.",
  },
  {
    id: "tesla-modeles-2024", publicationDay: "2026-12-11", cutoff: "2024-04-24",
    caseTitle: "Tesla promet des modèles moins chers", company: "Tesla · TSLA", sector: "Actions · Automobile", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/TSLA/history/?period1=1712620800&period2=1714608000" },
    context: ["Comprendre Tesla", "Tesla vend des véhicules électriques et des systèmes de stockage d’énergie. Pour son activité automobile, les volumes, les prix et les coûts des usines influencent les marges.", "https://ir.tesla.com/press-release/tesla-vehicle-production-deliveries-and-date-financial-results-webcast-first-quarter-2024"],
    values: `
      2024-04-09 176.8800
      2024-04-10 171.7600
      2024-04-11 174.6000
      2024-04-12 171.0500
      2024-04-15 161.4800
      2024-04-16 157.1100
      2024-04-17 155.4500
      2024-04-18 149.9300
      2024-04-19 147.0500
      2024-04-22 142.0500
      2024-04-23 144.6800
      2024-04-24 162.1300
      2024-04-25 170.1800
      2024-04-26 168.2900
      2024-04-29 194.0500
      2024-04-30 183.2800
      2024-05-01 179.9900
    `,
    clues: [
      ["Tesla", "2024-04-02", "Tesla livre près de 387 000 voitures", "Le constructeur produit plus de véhicules qu’il n’en livre au trimestre. Les livraisons donnent un premier aperçu des ventes réalisées, avant la publication des résultats financiers.", "https://ir.tesla.com/press-release/tesla-vehicle-production-deliveries-and-date-financial-results-webcast-first-quarter-2024", "Livraisons"],
      ["SEC · Tesla", "2024-04-23", "La stratégie des petits prix se précise", "La mise à jour trimestrielle évoque des modèles plus abordables et l’utilisation des lignes de production existantes. Il faut encore distinguer le calendrier annoncé des ventes effectivement réalisées.", "https://www.sec.gov/Archives/edgar/data/1318605/000095017024046895/tsla-20240423.htm", "Gamme"],
    ],
    explanation: "La première séance clôture à +4,97 % par rapport au point de départ. La cinquième se termine à +11,02 %. Le rebond s’est prolongé après la séance du 24 avril, malgré le recul des livraisons publié plus tôt dans le mois.",
  },
  {
    id: "apple-vision-2024", publicationDay: "2026-12-12", cutoff: "2024-02-02",
    caseTitle: "Apple lance le Vision Pro", company: "Apple · AAPL", sector: "Actions · Électronique", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/AAPL/history/?period1=1705536000&period2=1707523200" },
    context: ["Comprendre Apple", "Apple vend des appareils comme l’iPhone et le Mac, ainsi que des services numériques. Le Vision Pro ouvre une nouvelle catégorie d’appareils dans cet écosystème.", "https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/"],
    values: `
      2024-01-18 188.6300
      2024-01-19 191.5600
      2024-01-22 193.8900
      2024-01-23 195.1800
      2024-01-24 194.5000
      2024-01-25 194.1700
      2024-01-26 192.4200
      2024-01-29 191.7300
      2024-01-30 188.0400
      2024-01-31 184.4000
      2024-02-01 186.8600
      2024-02-02 185.8500
      2024-02-05 187.6800
      2024-02-06 189.3000
      2024-02-07 189.4100
      2024-02-08 188.3200
      2024-02-09 188.8500
    `,
    clues: [
      ["Apple", "2024-01-08", "Le casque arrive aux États-Unis", "Apple fixe le lancement américain au 2 février, avec un prix de départ de 3 499 dollars. Ce prix place le produit dans un segment très haut de gamme.", "https://www.apple.com/newsroom/2024/01/apple-vision-pro-available-in-the-us-on-february-2/", "Produit"],
      ["Apple", "2024-02-01", "Apple publie ses comptes à la veille du lancement", "Le chiffre d’affaires trimestriel augmente de 2 % sur un an et le bénéfice par action de 16 %. Ces chiffres décrivent l’activité existante avant les premières ventes du casque.", "https://www.apple.com/newsroom/2024/02/apple-reports-first-quarter-results/", "Résultats"],
    ],
    explanation: "La première séance clôture à +0,98 % par rapport au point de départ. La cinquième se termine à +1,61 %. Cette variation mesure le cours d’Apple dans son ensemble. Elle ne permet pas de déduire le volume de ventes du nouveau casque.",
  },
  {
    id: "obligations-fed-decembre-2024", publicationDay: "2026-12-13", cutoff: "2024-12-18",
    caseTitle: "La Fed baisse ses taux en décembre", company: "iShares Treasury Bond ETF · TLT", sector: "Obligations · Dette américaine", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/TLT/history/?period1=1733184000&period2=1735257600" },
    context: ["Comprendre iShares Treasury Bond ETF", "TLT est un fonds coté qui détient des obligations du Trésor américain de plus de vingt ans. Le cours de ces obligations est sensible aux variations des taux à long terme.", "https://www.ishares.com/us/products/239454/ISHARES-20-YEAR-TREASURY-BOND-ETF"],
    values: `
      2024-12-03 93.0600
      2024-12-04 94.0600
      2024-12-05 94.2500
      2024-12-06 94.3900
      2024-12-09 93.5200
      2024-12-10 93.0800
      2024-12-11 92.2000
      2024-12-12 91.0800
      2024-12-13 90.1500
      2024-12-16 90.4200
      2024-12-17 90.6400
      2024-12-18 89.1600
      2024-12-19 87.8100
      2024-12-20 88.3100
      2024-12-23 87.5000
      2024-12-24 87.8700
      2024-12-26 87.8200
    `,
    clues: [
      ["Federal Reserve", "2024-12-18", "La Fed baisse son taux d’un quart de point", "La banque centrale ramène la fourchette de son taux directeur à 4,25–4,50 %. Cette décision concerne un taux de court terme, alors que le fonds détient de la dette à long terme.", "https://www.federalreserve.gov/newsevents/pressreleases/monetary20241218a.htm", "Taux directeur"],
      ["Federal Reserve", "2024-12-18", "La trajectoire prévue pour 2025 change", "La projection médiane du taux directeur à fin 2025 passe de 3,4 % en septembre à 3,9 %. Les anticipations de taux futurs peuvent peser sur le cours des obligations, même quand le taux du jour baisse.", "https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20241218.htm", "Projections"],
    ],
    explanation: "La première séance clôture à −1,51 % par rapport au point de départ. La cinquième se termine à −1,50 %. Le cours de TLT a baissé malgré l’annonce de baisse du taux directeur. Un fonds d’obligations longues reste sensible aux taux attendus sur plusieurs années.",
  },
  {
    id: "disney-streaming-2024", publicationDay: "2026-12-14", cutoff: "2024-05-07",
    caseTitle: "Disney fait ses comptes dans le streaming", company: "Disney · DIS", sector: "Actions · Divertissement", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/DIS/history/?period1=1713744000&period2=1715731200" },
    context: ["Comprendre Disney", "Disney exploite des parcs, produit des films et vend des abonnements vidéo. Une hausse des revenus d’abonnement peut être absorbée par le coût des contenus ou l’acquisition de nouveaux clients.", "https://s206.q4cdn.com/979796730/files/doc_events/2024/05/q2-fy24-earnings.pdf"],
    values: `
      2024-04-22 111.9900
      2024-04-23 113.7100
      2024-04-24 113.9200
      2024-04-25 112.7700
      2024-04-26 112.7300
      2024-04-29 112.0800
      2024-04-30 111.1000
      2024-05-01 110.4800
      2024-05-02 112.6200
      2024-05-03 113.6600
      2024-05-06 116.4700
      2024-05-07 105.3900
      2024-05-08 105.4400
      2024-05-09 105.8000
      2024-05-10 105.7900
      2024-05-13 105.8300
      2024-05-14 105.3500
    `,
    clues: [
      ["Disney", "2024-05-07", "Le streaming de divertissement passe dans le vert", "Disney publie un bénéfice d’exploitation pour ses services directs de divertissement. Le périmètre de cet indicateur est important pour interpréter le résultat du streaming dans son ensemble.", "https://s206.q4cdn.com/979796730/files/doc_events/2024/05/q2-fy24-earnings.pdf", "Streaming"],
      ["Disney", "2024-05-07", "La direction détaille le calendrier de rentabilité", "La direction maintient un objectif de rentabilité pour l’ensemble du streaming au quatrième trimestre fiscal. Les résultats du trimestre et cet objectif portent donc sur deux échéances différentes.", "https://thewaltdisneycompany.com/app/uploads/2024/05/q2-fy24-earnings-transcript.pdf", "Perspectives"],
    ],
    explanation: "La première séance clôture à +0,05 % par rapport au point de départ. La cinquième se termine à −0,04 %. La forte baisse visible le 7 mai était déjà intégrée au prix de départ. Le verdict mesure uniquement ce qui s’est passé ensuite.",
  },
  {
    id: "amd-centres-donnees-2024", publicationDay: "2026-12-15", cutoff: "2024-10-30",
    caseTitle: "AMD mise sur les centres de données", company: "AMD · AMD", sector: "Actions · Semi-conducteurs", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/AMD/history/?period1=1728950400&period2=1730937600" },
    context: ["Comprendre AMD", "AMD conçoit des processeurs pour ordinateurs, consoles et serveurs. Ses puces Instinct jouent dans le même marché des accélérateurs d’IA que certaines puces de NVIDIA.", "https://www.amd.com/en/newsroom/press-releases/2024-10-10-amd-unveils-leadership-ai-solutions-at-advancing-a.html"],
    values: `
      2024-10-15 156.6400
      2024-10-16 156.1300
      2024-10-17 156.2500
      2024-10-18 155.9700
      2024-10-21 157.9000
      2024-10-22 154.0900
      2024-10-23 152.9100
      2024-10-24 153.4400
      2024-10-25 156.2300
      2024-10-28 159.9200
      2024-10-29 166.2500
      2024-10-30 148.6000
      2024-10-31 144.0700
      2024-11-01 141.8600
      2024-11-04 140.7100
      2024-11-05 141.6600
      2024-11-06 145.1000
    `,
    clues: [
      ["AMD", "2024-10-10", "AMD présente son accélérateur MI325X", "La puce est destinée aux centres de données et aux charges de travail d’IA. Une présentation produit donne une idée de l’offre à venir, tandis que les ventes montrent son adoption commerciale.", "https://www.amd.com/en/newsroom/press-releases/2024-10-10-amd-unveils-leadership-ai-solutions-at-advancing-a.html", "Produits IA"],
      ["AMD", "2024-10-29", "Les centres de données battent leur record", "Cette division atteint 3,5 milliards de dollars au trimestre. Le communiqué distingue ce moteur de croissance des activités jeux et systèmes embarqués.", "https://www.amd.com/en/newsroom/press-releases/2024-10-29-amd-reports-third-quarter-2024-financial-results.html", "Résultats"],
    ],
    explanation: "La première séance clôture à −3,05 % par rapport au point de départ. La cinquième se termine à −2,36 %. Les comptes montrent des trajectoires différentes selon les divisions. Le cours de l’action reflète l’évaluation de l’ensemble du groupe.",
  },
  {
    id: "walmart-commerce-2024", publicationDay: "2026-12-16", cutoff: "2024-11-19",
    caseTitle: "Walmart accélère en ligne", company: "Walmart · WMT", sector: "Actions · Distribution", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/WMT/history/?period1=1730678400&period2=1732665600" },
    context: ["Comprendre Walmart", "Walmart vend des produits de grande consommation en magasin et en ligne. Son réseau physique sert aussi au retrait des commandes et à la livraison.", "https://corporate.walmart.com/news/2024/11/19/walmart-releases-q3-fy25-earnings"],
    values: `
      2024-11-04 82.4500
      2024-11-05 83.6800
      2024-11-06 83.4400
      2024-11-07 83.8500
      2024-11-08 84.8300
      2024-11-11 84.2100
      2024-11-12 84.9900
      2024-11-13 85.5000
      2024-11-14 84.4700
      2024-11-15 84.2500
      2024-11-18 84.0800
      2024-11-19 86.6000
      2024-11-20 87.1800
      2024-11-21 88.3900
      2024-11-22 90.4400
      2024-11-25 89.5000
      2024-11-26 91.3100
    `,
    clues: [
      ["Walmart", "2024-11-19", "Les ventes en ligne progressent de 27 %", "Walmart cite les commandes préparées en magasin et les ventes de sa place de marché. Le réseau de magasins sert donc aussi à développer le numérique.", "https://corporate.walmart.com/news/2024/11/19/walmart-releases-q3-fy25-earnings", "Commerce en ligne"],
      ["Walmart", "2024-11-19", "Walmart relève ses objectifs annuels", "La présentation met à jour les prévisions de ventes et de bénéfice ajusté pour l’exercice. Ces objectifs donnent un point de comparaison avec les chiffres déjà publiés.", "https://stock.walmart.com/sec-filings/all-sec-filings/content/0000104169-24-000170/earningspresentationfy25.htm", "Prévisions"],
    ],
    explanation: "La première séance clôture à +0,67 % par rapport au point de départ. La cinquième se termine à +5,44 %. La hausse s’est prolongée après le jour des résultats. Les cinq séances mélangent la digestion de la publication et les nouvelles du reste du marché.",
  },
  {
    id: "boeing-max-2024", publicationDay: "2026-12-17", cutoff: "2024-01-25",
    caseTitle: "Boeing face au plafond de production", company: "Boeing · BA", sector: "Actions · Aéronautique", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/BA/history/?period1=1704758400&period2=1706832000" },
    context: ["Comprendre Boeing", "Boeing fabrique des avions commerciaux et des équipements de défense. Dans l’aviation civile, des retards de production ou de livraison peuvent décaler l’arrivée de trésorerie.", "https://www.faa.gov/newsroom/faa-halts-boeing-max-production-expansion-improve-quality-control-also-lays-out-extensive"],
    values: `
      2024-01-09 225.7600
      2024-01-10 227.8400
      2024-01-11 222.6600
      2024-01-12 217.7000
      2024-01-16 200.5200
      2024-01-17 203.0600
      2024-01-18 211.6100
      2024-01-19 215.0200
      2024-01-22 214.9300
      2024-01-23 211.5000
      2024-01-24 214.1300
      2024-01-25 201.8800
      2024-01-26 205.4700
      2024-01-29 205.1900
      2024-01-30 200.4400
      2024-01-31 211.0400
      2024-02-01 209.8100
    `,
    clues: [
      ["FAA", "2024-01-24", "La FAA bloque l’augmentation de la production du MAX", "Le régulateur américain annonce qu’il ne permettra pas d’augmenter la production tant que les problèmes de qualité ne seront pas résolus. Ce plafond limite la capacité de Boeing à accélérer les livraisons.", "https://www.faa.gov/newsroom/faa-halts-boeing-max-production-expansion-improve-quality-control-also-lays-out-extensive", "Production"],
      ["FAA", "2024-01-24", "Des inspections permettent un retour en service", "La FAA décrit les vérifications à effectuer sur les appareils immobilisés. La remise en service concerne des avions déjà livrés, tandis que le plafond agit sur la production future.", "https://www.faa.gov/newsroom/updates-boeing-737-9-max-aircraft", "Inspections"],
    ],
    explanation: "La première séance clôture à +1,78 % par rapport au point de départ. La cinquième se termine à +3,93 %. Le cours peut remonter alors même qu’un plafond de production demeure. Le retour des appareils en service et la capacité d’en livrer de nouveaux sont deux enjeux distincts.",
  },
  {
    id: "alphabet-dividende-2024", publicationDay: "2026-12-18", cutoff: "2024-04-26",
    caseTitle: "Alphabet verse son premier dividende", company: "Alphabet · GOOG", sector: "Actions · Internet", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/GOOG/history/?period1=1712793600&period2=1714780800" },
    context: ["Comprendre Alphabet", "Alphabet regroupe Google, YouTube et une activité de cloud. La publicité finance une grande partie du groupe, tandis que les centres de données mobilisent des investissements importants.", "https://www.sec.gov/Archives/edgar/data/1652044/000165204424000047/googexhibit991q12024.htm"],
    values: `
      2024-04-11 160.7900
      2024-04-12 159.1900
      2024-04-15 156.3300
      2024-04-16 156.0000
      2024-04-17 156.8800
      2024-04-18 157.4600
      2024-04-19 155.7200
      2024-04-22 157.9500
      2024-04-23 159.9200
      2024-04-24 161.1000
      2024-04-25 157.9500
      2024-04-26 173.6900
      2024-04-29 167.9000
      2024-04-30 164.6400
      2024-05-01 165.5700
      2024-05-02 168.4600
      2024-05-03 168.9900
    `,
    clues: [
      ["SEC · Alphabet", "2024-04-25", "Alphabet publie ses ventes et ses marges", "Le groupe annonce 80,5 milliards de dollars de chiffre d’affaires et une marge d’exploitation de 32 %. Ces données donnent un repère pour juger de la rentabilité du trimestre.", "https://www.sec.gov/Archives/edgar/data/1652044/000165204424000047/googexhibit991q12024.htm", "Résultats"],
      ["SEC · Alphabet", "2024-04-25", "Le conseil approuve 20 cents par action", "Le premier dividende est approuvé pour les trois classes d’actions. Cette décision introduit un versement régulier aux actionnaires, en plus des rachats d’actions.", "https://www.sec.gov/Archives/edgar/data/1652044/000165204424000053/goog-20240331.htm", "Dividende"],
    ],
    explanation: "La première séance clôture à −3,33 % par rapport au point de départ. La cinquième se termine à −2,71 %. Le cours a reculé après le bond du 26 avril. Le lancement d’un dividende et la variation sur cinq séances décrivent deux choses différentes.",
  },
  {
    id: "goldman-trading-2024", publicationDay: "2026-12-19", cutoff: "2024-10-15",
    caseTitle: "Goldman Sachs et le retour des opérations", company: "Goldman Sachs · GS", sector: "Actions · Finance", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/GS/history/?period1=1727654400&period2=1729641600" },
    context: ["Comprendre Goldman Sachs", "Goldman Sachs conseille des entreprises, organise des émissions de titres et intervient sur les marchés. Les commissions de conseil et de financement dépendent du nombre et de la taille des opérations.", "https://www.goldmansachs.com/pressroom/press-releases/2024/2024-10-15-q3-results"],
    values: `
      2024-09-30 495.1100
      2024-10-01 490.1700
      2024-10-02 491.9900
      2024-10-03 486.1000
      2024-10-04 495.1600
      2024-10-07 494.6200
      2024-10-08 496.5700
      2024-10-09 505.1800
      2024-10-10 503.7200
      2024-10-11 516.3000
      2024-10-14 522.7500
      2024-10-15 522.3800
      2024-10-16 529.8600
      2024-10-17 529.0000
      2024-10-18 528.5000
      2024-10-21 517.8000
      2024-10-22 518.3000
    `,
    clues: [
      ["Goldman Sachs", "2024-10-15", "Le bénéfice par action atteint 8,40 dollars", "Le groupe améliore son bénéfice par rapport au même trimestre de 2023. Les résultats présentent aussi les contributions séparées des activités de la banque.", "https://www.goldmansachs.com/pressroom/press-releases/2024/2024-10-15-q3-results", "Bénéfice"],
      ["Goldman Sachs", "2024-10-15", "Les commissions de financement remontent", "Les résultats trimestriels et leur présentation permettent de séparer les commissions de banque d’affaires du négoce. Les émissions de dette apportent une lecture différente de celle des profits de trading.", "https://www.goldmansachs.com/investor-relations/presentations/2024/broadcast-third-quarter-2024", "Banque d’affaires"],
    ],
    explanation: "La première séance clôture à +1,43 % par rapport au point de départ. La cinquième se termine à −0,78 %. Le bénéfice publié concerne le trimestre passé. Les commissions des prochaines opérations restent à confirmer.",
  },
  {
    id: "netflix-abonnes-2025", publicationDay: "2026-12-20", cutoff: "2025-01-22",
    caseTitle: "Netflix franchit les 300 millions", company: "Netflix · NFLX", sector: "Actions · Streaming", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/NFLX/history/?period1=1735862400&period2=1738195200" },
    context: ["Comprendre Netflix", "Netflix vend des abonnements vidéo dans le monde et propose une formule avec publicité. Les recettes dépendent du nombre de clients, du prix des offres et de l’activité publicitaire.", "https://s22.q4cdn.com/959853165/files/doc_financials/2024/q4/FINAL-Q4-24-Shareholder-Letter.pdf"],
    values: `
      2025-01-03 88.1050
      2025-01-06 88.1790
      2025-01-07 87.9190
      2025-01-08 87.5000
      2025-01-10 83.7690
      2025-01-13 84.0290
      2025-01-14 82.8400
      2025-01-15 84.8260
      2025-01-16 84.2370
      2025-01-17 85.8100
      2025-01-21 86.9680
      2025-01-22 95.3990
      2025-01-23 98.4860
      2025-01-24 97.7590
      2025-01-27 97.1890
      2025-01-28 97.1830
      2025-01-29 97.8150
    `,
    clues: [
      ["Netflix", "2025-01-21", "Le groupe dépasse 300 millions d’abonnements", "Près de 19 millions d’abonnements payants nets s’ajoutent sur le trimestre. Le document montre l’élan de fin d’année et donne les objectifs pour la suite.", "https://s22.q4cdn.com/959853165/files/doc_financials/2024/q4/FINAL-Q4-24-Shareholder-Letter.pdf", "Abonnements"],
      ["Netflix", "2025-01-21", "La direction détaille les hausses de prix", "Netflix relève certains tarifs sur plusieurs marchés, dont les États-Unis. Une hausse peut augmenter les recettes par client, tandis que les départs éventuels peuvent réduire ce gain.", "https://ir.netflix.net/investor-news-and-events/investor-events/event-details/2025/Netflix-Fourth-Quarter-2024-Earnings-Interview-2025-sZnTu2Hz5E/default.aspx", "Tarifs"],
    ],
    explanation: "La première séance clôture à +3,24 % par rapport au point de départ. La cinquième se termine à +2,53 %. La séance qui a suivi la lettre aux actionnaires compte déjà dans le prix de départ. Le pari commence après ce premier mouvement.",
  },
  {
    id: "ford-pro-2024", publicationDay: "2026-12-21", cutoff: "2024-10-29",
    caseTitle: "Ford Pro soutient le groupe", company: "Ford · F", sector: "Actions · Automobile", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/F/history/?period1=1728864000&period2=1730851200" },
    context: ["Comprendre Ford", "Ford vend des voitures particulières et des utilitaires. Ford Pro sert les flottes professionnelles, tandis que la division Model e se concentre sur les véhicules électriques.", "https://www.fromtheroad.ford.com/us/en/articles/2024/third-quarter-2024-financial-results"],
    values: `
      2024-10-14 10.9200
      2024-10-15 10.8400
      2024-10-16 11.0300
      2024-10-17 11.0700
      2024-10-18 11.1000
      2024-10-21 10.8800
      2024-10-22 11.1100
      2024-10-23 11.0600
      2024-10-24 11.2400
      2024-10-25 11.0700
      2024-10-28 11.3700
      2024-10-29 10.4100
      2024-10-30 10.4700
      2024-10-31 10.2900
      2024-11-01 10.2200
      2024-11-04 10.3600
      2024-11-05 10.6000
    `,
    clues: [
      ["Ford", "2024-10-28", "Ford Pro augmente ses ventes de 13 %", "La branche professionnelle progresse et ses abonnements logiciels payants augmentent. Les services aux flottes peuvent générer des revenus après la vente des véhicules.", "https://www.fromtheroad.ford.com/us/en/articles/2024/third-quarter-2024-financial-results", "Flottes"],
      ["SEC · Ford", "2024-10-28", "Ford recadre son objectif annuel", "Le constructeur prévoit environ 10 milliards de dollars de bénéfice opérationnel ajusté pour l’année. Les pertes attendues dans l’électrique pèsent sur cet objectif, malgré la contribution de Ford Pro.", "https://www.sec.gov/Archives/edgar/data/37996/000003799624000183/f-20241028.htm", "Prévisions"],
    ],
    explanation: "La première séance clôture à +0,58 % par rapport au point de départ. La cinquième se termine à +1,83 %. La déception initiale apparaît dans la partie visible du graphique. Le résultat mesure le mouvement depuis cette clôture plus basse.",
  },
  {
    id: "pfizer-releve-2024", publicationDay: "2026-12-22", cutoff: "2024-10-29",
    caseTitle: "Pfizer relève ses prévisions", company: "Pfizer · PFE", sector: "Actions · Pharmacie", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/PFE/history/?period1=1728864000&period2=1730851200" },
    context: ["Comprendre Pfizer", "Pfizer développe et vend des médicaments et des vaccins. Le calendrier des commandes saisonnières et les ventes de traitements peuvent faire varier fortement les recettes d’un trimestre à l’autre.", "https://www.sec.gov/Archives/edgar/data/78003/000007800324000188/pfe-9292024xex99.htm"],
    values: `
      2024-10-14 29.0800
      2024-10-15 29.4400
      2024-10-16 29.6700
      2024-10-17 29.2700
      2024-10-18 29.2200
      2024-10-21 28.9300
      2024-10-22 28.8400
      2024-10-23 28.8600
      2024-10-24 28.6400
      2024-10-25 28.4500
      2024-10-28 28.8600
      2024-10-29 28.4600
      2024-10-30 28.5200
      2024-10-31 28.3000
      2024-11-01 28.0900
      2024-11-04 27.7600
      2024-11-05 27.9900
    `,
    clues: [
      ["SEC · Pfizer", "2024-10-29", "Les produits liés au COVID soutiennent les recettes", "Le communiqué isole les ventes de Comirnaty et de Paxlovid. Cette distinction aide à évaluer la part de la croissance liée à ces produits et celle du reste du portefeuille.", "https://www.sec.gov/Archives/edgar/data/78003/000007800324000188/pfe-9292024xex99.htm", "Ventes"],
      ["Pfizer", "2024-10-29", "Pfizer révise ses objectifs pour 2024", "Pfizer remonte ses fourchettes de chiffre d’affaires et de bénéfice ajusté. Une révision annuelle donne une indication sur le reste de l’exercice, en plus du trimestre écoulé.", "https://s206.q4cdn.com/795948973/files/doc_financials/2024/q3/Q3-2024-PFE-Earnings-Release-Final.pdf", "Prévisions"],
    ],
    explanation: "La première séance clôture à +0,21 % par rapport au point de départ. La cinquième se termine à −1,65 %. Le cours a baissé sur la fenêtre malgré le relèvement des objectifs. Les cinq séances mesurent le titre entier, au-delà de la performance des produits liés au COVID.",
  },
  {
    id: "microsoft-azure-2025", publicationDay: "2026-12-23", cutoff: "2025-01-30",
    caseTitle: "Microsoft et le coût de l’IA", company: "Microsoft · MSFT", sector: "Actions · Cloud", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/MSFT/history/?period1=1736812800&period2=1738886400" },
    context: ["Comprendre Microsoft", "Microsoft vend des logiciels et des services numériques. Avec Azure, il loue aux entreprises de la puissance de calcul et du stockage dans ses centres de données.", "https://www.microsoft.com/en-us/investor/earnings/fy-2025-q2/press-release-webcast"],
    values: `
      2025-01-14 415.6700
      2025-01-15 426.3100
      2025-01-16 424.5800
      2025-01-17 429.0300
      2025-01-21 428.5000
      2025-01-22 446.2000
      2025-01-23 446.7100
      2025-01-24 444.0600
      2025-01-27 434.5600
      2025-01-28 447.2000
      2025-01-29 442.3300
      2025-01-30 414.9900
      2025-01-31 415.0600
      2025-02-03 410.9200
      2025-02-04 412.3700
      2025-02-05 413.2900
      2025-02-06 415.8200
    `,
    clues: [
      ["Microsoft", "2025-01-29", "Azure et les services cloud progressent de 31 %", "Microsoft publie ce taux pour Azure et les autres services cloud sur un an. Ce périmètre est plus étroit que l’ensemble des activités cloud du groupe.", "https://www.microsoft.com/en-us/investor/earnings/fy-2025-q2/press-release-webcast", "Azure"],
      ["Microsoft", "2025-01-29", "Les dépenses d’infrastructure pèsent sur la marge", "La direction explique que le déploiement d’infrastructures d’IA contribue au recul de la marge brute du cloud. La hausse de la demande et le coût des capacités se lisent ensemble.", "https://www.microsoft.com/en-us/investor/events/fy-2025/earnings-fy-2025-q2", "Marge"],
    ],
    explanation: "La première séance clôture à +0,02 % par rapport au point de départ. La cinquième se termine à +0,20 %. La baisse du 30 janvier est déjà dans le cours de départ. Le verdict porte sur les cinq clôtures qui suivent la réaction immédiate aux résultats.",
  },
  {
    id: "coinbase-volume-2024", publicationDay: "2026-12-24", cutoff: "2024-05-03",
    caseTitle: "Coinbase profite du retour des échanges", company: "Coinbase · COIN", sector: "Actions · Cryptoactifs", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/COIN/history/?period1=1713398400&period2=1715385600" },
    context: ["Comprendre Coinbase", "Coinbase exploite une plateforme d’échange de cryptoactifs et vend aussi des services de garde et d’abonnement. Le graphique suit les actions Coinbase, dont les recettes dépendent en partie de l’activité des utilisateurs.", "https://s27.q4cdn.com/397450999/files/doc_financials/2024/Q1-24-Shareholder-Letter-Press-Release.pdf"],
    values: `
      2024-04-18 218.0800
      2024-04-19 211.0100
      2024-04-22 225.8600
      2024-04-23 236.4300
      2024-04-24 224.3700
      2024-04-25 223.6100
      2024-04-26 236.3200
      2024-04-29 218.1600
      2024-04-30 203.9300
      2024-05-01 210.0900
      2024-05-02 228.8500
      2024-05-03 223.2500
      2024-05-06 226.9300
      2024-05-07 214.3400
      2024-05-08 211.2000
      2024-05-09 210.4500
      2024-05-10 200.9200
    `,
    clues: [
      ["Coinbase", "2024-05-02", "Les échanges soutiennent les revenus", "Le groupe publie des recettes de transaction en hausse sur le trimestre. Les commissions dépendent des volumes et du type de clients qui passent leurs ordres.", "https://s27.q4cdn.com/397450999/files/doc_financials/2024/Q1-24-Shareholder-Letter-Press-Release.pdf", "Transactions"],
      ["Coinbase", "2024-05-02", "La garde et les abonnements diversifient les recettes", "La lettre détaille aussi les recettes d’abonnements et de services. Ces revenus donnent un autre repère lorsque les volumes de transactions se retournent.", "https://investor.coinbase.com/news/news-details/2024/Coinbase-Releases-First-Quarter-2024-Shareholder-Letter/default.aspx", "Services"],
    ],
    explanation: "La première séance clôture à +1,65 % par rapport au point de départ. La cinquième se termine à −10,00 %. Les commissions annoncées décrivent l’activité du trimestre passé. Le prix de l’action peut ensuite évoluer avec les attentes sur les prochains volumes.",
  },
  {
    id: "gm-perspectives-2025", publicationDay: "2026-12-25", cutoff: "2025-01-28",
    caseTitle: "General Motors fixe ses objectifs pour 2025", company: "General Motors · GM", sector: "Actions · Automobile", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/GM/history/?period1=1736467200&period2=1738713600" },
    context: ["Comprendre General Motors", "General Motors vend des véhicules sous des marques comme Chevrolet et Cadillac. Ses marges varient selon le prix de vente, le mix de modèles, les coûts de production et le financement.", "https://investor.gm.com/news-releases/news-release-details/gm-releases-full-year-and-fourth-quarter-2024-results-and-2025/"],
    values: `
      2025-01-10 49.8500
      2025-01-13 49.9300
      2025-01-14 50.9400
      2025-01-15 51.7000
      2025-01-16 51.8400
      2025-01-17 50.9700
      2025-01-21 53.8900
      2025-01-22 52.7600
      2025-01-23 54.2200
      2025-01-24 53.9100
      2025-01-27 54.9200
      2025-01-28 50.0400
      2025-01-29 49.7800
      2025-01-30 49.5000
      2025-01-31 49.4600
      2025-02-03 47.9000
      2025-02-04 48.5700
    `,
    clues: [
      ["General Motors", "2025-01-28", "GM publie 187 milliards de dollars de ventes annuelles", "Le groupe publie à la fois ses résultats du dernier trimestre et ceux de l’année. Ce bilan sert de point de départ pour comparer les engagements pris pour 2025.", "https://investor.gm.com/news-releases/news-release-details/gm-releases-full-year-and-fourth-quarter-2024-results-and-2025/", "Résultats"],
      ["General Motors", "2025-01-28", "La direction détaille ses priorités pour 2025", "La lettre aborde le mix de véhicules et l’amélioration attendue de l’activité électrique. Le bénéfice futur reste sensible au rythme de production et aux prix de vente.", "https://generalmotorscompany.gcs-web.com/news-releases/news-release-details/q4-2024-letter-shareholders", "Perspectives"],
    ],
    explanation: "La première séance clôture à −0,52 % par rapport au point de départ. La cinquième se termine à −2,94 %. L’objectif annuel et les résultats passés sont deux informations distinctes. Sur ce dossier, le cours a continué à reculer après la date du pari.",
  },
  {
    id: "meta-depenses-ia-2024", publicationDay: "2026-12-26", cutoff: "2024-04-25",
    caseTitle: "Meta augmente ses dépenses pour l’IA", company: "Meta · META", sector: "Actions · Réseaux sociaux", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/META/history/?period1=1712707200&period2=1714694400" },
    context: ["Comprendre Meta", "Meta exploite Facebook, Instagram et WhatsApp. La publicité génère l’essentiel de ses revenus, tandis que les infrastructures d’IA demandent des investissements importants.", "https://investor.atmeta.com/investor-news/press-release-details/2024/Meta-Reports-First-Quarter-2024-Results/default.aspx"],
    values: `
      2024-04-10 519.8300
      2024-04-11 523.1600
      2024-04-12 511.9000
      2024-04-15 500.2300
      2024-04-16 499.7600
      2024-04-17 494.1700
      2024-04-18 501.8000
      2024-04-19 481.0700
      2024-04-22 481.7300
      2024-04-23 496.1000
      2024-04-24 493.5000
      2024-04-25 441.3800
      2024-04-26 443.2900
      2024-04-29 432.6200
      2024-04-30 430.1700
      2024-05-01 439.1900
      2024-05-02 441.6800
    `,
    clues: [
      ["Meta", "2024-04-24", "Meta publie des recettes en hausse", "Le chiffre d’affaires trimestriel augmente de 27 % sur un an. Le communiqué donne aussi le nombre de publicités affichées et leur prix moyen, deux leviers distincts.", "https://investor.atmeta.com/investor-news/press-release-details/2024/Meta-Reports-First-Quarter-2024-Results/default.aspx", "Publicité"],
      ["Meta", "2024-04-24", "Meta prévoit d’investir davantage", "Les comptes accompagnent une hausse de la fourchette prévue pour les dépenses d’investissement. Les capacités de calcul supplémentaires ont un coût avant de pouvoir générer de nouveaux revenus.", "https://s21.q4cdn.com/399680738/files/doc_financials/2024/q1/Meta-03-31-2024-Exhibit-99-1_FINAL.pdf", "Investissement"],
    ],
    explanation: "La première séance clôture à +0,43 % par rapport au point de départ. La cinquième se termine à +0,07 %. La forte baisse du lendemain de la publication est déjà dans le cours de départ. Une variation finale proche de zéro ne signifie pas que cette première baisse a été effacée.",
  },
  {
    id: "adobe-abonnements-2024", publicationDay: "2026-12-27", cutoff: "2024-09-13",
    caseTitle: "Adobe présente ses revenus récurrents", company: "Adobe · ADBE", sector: "Actions · Logiciels", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/ADBE/history/?period1=1724803200&period2=1726876800" },
    context: ["Comprendre Adobe", "Adobe édite des logiciels de création et de gestion de documents, dont Photoshop et Acrobat. Les abonnements et leur renouvellement occupent une place centrale dans ses revenus.", "https://news.adobe.com/news/news-details/2024/adobe-reports-record-revenue-in-q3-fiscal-2024"],
    values: `
      2024-08-28 560.5400
      2024-08-29 569.6300
      2024-08-30 574.4100
      2024-09-03 571.0400
      2024-09-04 575.2500
      2024-09-05 567.9300
      2024-09-06 563.4100
      2024-09-09 569.8800
      2024-09-10 574.4800
      2024-09-11 580.3800
      2024-09-12 586.5500
      2024-09-13 536.8700
      2024-09-16 521.5000
      2024-09-17 515.0300
      2024-09-18 508.1300
      2024-09-19 526.4400
      2024-09-20 522.3000
    `,
    clues: [
      ["Adobe", "2024-09-12", "Adobe annonce un trimestre record", "Le chiffre d’affaires atteint 5,41 milliards de dollars. Les chiffres par activité aident à lire la croissance des outils de création et de gestion de documents.", "https://news.adobe.com/news/news-details/2024/adobe-reports-record-revenue-in-q3-fiscal-2024", "Résultats"],
      ["Adobe", "2024-09-12", "Adobe présente son objectif d’abonnements", "La direction détaille les recettes récurrentes et les objectifs pour le trimestre suivant. Cet indicateur porte sur les abonnements et donne une autre lecture que le chiffre d’affaires déjà enregistré.", "https://www.adobe.com/content/dam/cc/en/investor-relations/pdfs/Q3-FY2024-earnings-transcript.pdf", "Revenus récurrents"],
    ],
    explanation: "La première séance clôture à −2,86 % par rapport au point de départ. La cinquième se termine à −2,71 %. Le recul après la date du pari s’ajoute à celui de la séance qui a suivi la publication. Le record de ventes est un fait passé, tandis que le cours intègre aussi les perspectives.",
  },
  {
    id: "amazon-aws-change-2025", publicationDay: "2026-12-28", cutoff: "2025-02-07",
    caseTitle: "Amazon entre cloud et effet de change", company: "Amazon · AMZN", sector: "Actions · Commerce et cloud", currency: '$',
    source: { name: 'Yahoo Finance · clôtures ajustées des fractionnements', url: "https://finance.yahoo.com/quote/AMZN/history/?period1=1737590400&period2=1739577600" },
    context: ["Comprendre Amazon", "Amazon exploite une place de marché et un vaste réseau logistique. Sa division AWS fournit des services de calcul à la demande aux entreprises.", "https://ir.aboutamazon.com/news-release/news-release-details/2025/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx"],
    values: `
      2025-01-23 235.4200
      2025-01-24 234.8500
      2025-01-27 235.4200
      2025-01-28 238.1500
      2025-01-29 237.0700
      2025-01-30 234.6400
      2025-01-31 237.6800
      2025-02-03 237.4200
      2025-02-04 242.0600
      2025-02-05 236.1700
      2025-02-06 238.8300
      2025-02-07 229.1500
      2025-02-10 233.1400
      2025-02-11 232.7600
      2025-02-12 228.9300
      2025-02-13 230.3700
      2025-02-14 228.6800
    `,
    clues: [
      ["Amazon", "2025-02-06", "AWS augmente ses ventes de 19 %", "Le groupe sépare les résultats d’AWS de ses activités de vente au détail. La croissance du cloud peut donc être analysée indépendamment du commerce.", "https://ir.aboutamazon.com/news-release/news-release-details/2025/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx", "AWS"],
      ["Amazon", "2025-02-06", "Amazon chiffre un effet de change défavorable", "Pour le trimestre suivant, le groupe prévoit environ 2,1 milliards de dollars d’effet de change défavorable sur les ventes. Les ventes faites en monnaies étrangères valent moins une fois converties si le dollar se renforce.", "https://ir.aboutamazon.com/news-release/news-release-details/2025/Amazon-com-Announces-Fourth-Quarter-Results/default.aspx#:~:text=First%20Quarter%202025%20Guidance", "Prévisions"],
    ],
    explanation: "La première séance clôture à +1,74 % par rapport au point de départ. La cinquième se termine à −0,21 %. Les variations de change affectent les prévisions de ventes consolidées. Sur cinq séances, la faible variation du titre ne permet pas d’isoler l’effet du change ou celui d’AWS.",
  },
].map(fromSeries);

export function dailyEpisodeOn(day) {
  return episodes.find(({ publicationDay }) => publicationDay === day) ?? null;
}

export function archiveEpisodesOn(day) {
  return episodes.filter(({ publicationDay }) => !publicationDay || publicationDay < day)
    .sort((a, b) => (b.publicationDay ?? '').localeCompare(a.publicationDay ?? '') ||
      b.cutoff.localeCompare(a.cutoff));
}
