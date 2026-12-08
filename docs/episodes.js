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
    cutoff: '2025-04-04', source: tsp, context: fundContext,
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
].map(fromSeries);
