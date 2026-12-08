const fundContext = [
  'What the C Fund tracks',
  'The C Fund is part of the US federal employee retirement savings plan. It tracks large US-listed companies through the S&P 500. The chart shows the dollar price of one share of the fund.',
];
const treasuryContext = [
  'What the ten-year yield measures',
  'This is a benchmark for what the US government pays to borrow for ten years. When investors bid up the price of an existing fixed-rate bond, its yield falls. In this challenge, you predict the change in yield in basis points.',
];

export const englishDossiers = {
  'tarifs-2025': {
    title: 'The tariff shock', company: 'C Fund · US equities', context: fundContext,
    clues: [
      ['Washington announces new tariffs', 'The order sets a 10% baseline rate and higher rates for some trading partners. Importers could face higher costs for components or finished goods. The effect on margins depends on whether companies absorb those costs or pass them on to customers.', 'Tariffs', 'White House'],
      ['US employment rises in March', 'The first estimate shows 228,000 nonfarm jobs added in March. That gives investors a snapshot of US activity before the new tariffs took effect. It also provides a baseline for comparing the figures that follow.', 'US employment'],
    ],
    explanation: 'The fund kept falling for two sessions before rebounding on 9 April. That coincided with the announcement of a pause on some tariffs.',
    source: 'Thrift Savings Plan · C Fund prices (TSPfolio copy)', afterSource: 'White House · 9 April decision',
  },
  'svb-2023': {
    title: 'The fall of Silicon Valley Bank', company: 'US ten-year Treasury yield', context: treasuryContext,
    clues: [
      ['Authorities protect SVB deposits', 'The joint statement says Silicon Valley Bank depositors will have access to their funds from Monday 13 March. A similar measure applies to Signature Bank. Protecting deposits aims to reduce the risk of sudden withdrawals at other banks.', 'Bank deposits', 'US Treasury, Federal Reserve and FDIC'],
      ['The Fed announces emergency lending', 'The Fed offers eligible institutions loans of up to one year. Banks can pledge certain bonds as collateral. That lets them meet withdrawals without having to sell those securities immediately.', 'Emergency loans', 'Federal Reserve'],
    ],
    explanation: 'After 13 March, the yield rose initially, then dropped below its starting level. The prediction measures the US Treasury yield.',
    source: 'Federal Reserve · FRED series DGS10',
  },
  'brexit-2016': {
    title: 'Sterling faces Brexit', company: 'Euro / Pound sterling',
    context: ['How to read the euro against the pound', 'The ECB reference rate tells you how many pounds one euro buys. If the line goes up, the euro buys more pounds. The referendum changes expectations about trade and the UK economy.'],
    clues: [
      ['The UK votes to leave the European Union', 'David Cameron acknowledges the result and says a new prime minister will take over the negotiations. The decision sets a political direction, while the terms of departure remain unsettled. Investors still have to assess the possible implications for trade and investment.', 'Referendum', 'UK government'],
      ['The central bank prepares for market stress', 'The governor says the Bank of England is ready to provide more liquidity if needed. That support aims to keep banks and markets functioning. Consider that support separately from uncertainty over future trade arrangements.', 'Central bank response', 'Bank of England'],
    ],
    explanation: 'The ECB series is quoted in pounds per euro. Its rise means the pound lost value against the euro over the five sessions.',
    source: 'ECB · GBP per EUR reference rate (CSV)',
  },
  'covid-2020': {
    title: 'Markets at the start of the pandemic', company: 'C Fund · US equities', context: fundContext,
    clues: [
      ['WHO characterises COVID-19 as a pandemic', 'WHO reports rapid spread across many countries and urges governments to act. For a broad equity fund, one question is how many companies could see sales or operations disrupted. The duration of the shock remains uncertain.', 'WHO announcement', 'World Health Organization'],
      ['The US declares a national emergency', 'The proclamation signed on 13 March activates emergency powers in response to the health crisis. Published on 18 March, it allows certain healthcare rules to be changed temporarily. It shows the scale of the official response while the economic impact remains uncertain.', 'National emergency'],
      ['The Fed expands its support', 'The Fed announces Treasury purchases and other measures designed to support credit. The aim is to keep funding accessible to households and businesses during the crisis. This is a signal of financial support while the health outlook remains difficult.', 'Fed support', 'Federal Reserve'],
    ],
    explanation: 'The equity fund rebounded in the next session. Despite another fall on 27 March, it ended the five sessions above its level on 23 March.',
    source: 'Thrift Savings Plan · C Fund prices (TSPfolio copy)',
  },
  'fed-2022': {
    title: 'The Fed steps up its rate rises', company: 'US ten-year Treasury yield', context: treasuryContext,
    clues: [
      ['US inflation reaches 8.3% over the year', 'The August release shows inflation at 8.3% year on year. Excluding food and energy, prices also rose by 0.6% over the month. Persistent inflation can make a rapid return to lower rates seem less likely.', 'Inflation'],
      ['The Fed raises its policy rate', 'The target range moves to 3–3.25%. The Fed says further increases are likely to be appropriate. The ten-year yield responds to what the market expects over several years as well as that day’s decision.', 'Rate decision', 'Federal Reserve'],
      ['Rate projections move higher', 'The median projection for the end of 2022 rises from 3.4% in June to 4.4% in September. It summarises Fed officials’ projections at that meeting. Consider how much of that new path investors may already have priced in.', 'Fed projections', 'Federal Reserve'],
    ],
    explanation: 'The ten-year yield climbed after the meeting and reached 3.97% on 27 September. It gave back part of that rise by the fifth observation.',
    source: 'Federal Reserve · FRED series DGS10',
  },
  'bce-2022': {
    title: 'The euro faces rising rates', company: 'Euro / US dollar',
    context: ['How to read the euro against the dollar', 'The ECB reference rate tells you how many dollars one euro buys. An upward move means the euro strengthens against the dollar. ECB and Fed announcements can move the pair by shifting expectations on either side of the Atlantic.'],
    clues: [
      ['Euro area inflation accelerates', 'The August flash estimate puts inflation at 9.1% over the year, up from 8.9% in July. That gives investors a reason to expect higher European rates. It can also squeeze household purchasing power and spending.', 'European inflation'],
      ['The ECB raises rates by 75 basis points', 'The ECB raises its three policy rates by 0.75 percentage points. It also expects euro area growth to slow markedly. Higher rates can support the euro, while a weaker growth outlook can weigh on it.', 'ECB decision', 'ECB'],
    ],
    explanation: 'The euro initially rose against the dollar. The ECB reference rate then moved back below one dollar per euro.',
    source: 'ECB · USD per EUR reference rate (CSV)', afterSource: 'Bureau of Labor Statistics · US inflation release on 13 September',
  },
  'nvidia-deepseek': {
    title: 'NVIDIA faces DeepSeek',
    context: ['What NVIDIA sells', 'NVIDIA designs graphics processors, computing systems and software. Its chips are used in gaming and for training and running AI models in data centres. The challenge starts as investors reassess how much computing power those models need.'],
    clues: [
      ['DeepSeek publishes its R1 results', 'DeepSeek presents a model that rivals OpenAI o1 on some reasoning tasks and releases smaller variants. More efficient models could reduce the number of chips needed for a given task. Lower running costs could also encourage more widespread use.', 'DeepSeek-R1'],
      ['NVIDIA bets on AI running on PCs', 'At CES, NVIDIA presents models designed for computers equipped with its RTX chips. It says the RTX 50 series can run some models with less memory. This shows how the company aims to sell chips for AI workloads that run directly on a PC.', 'NVIDIA products'],
    ],
    explanation: 'The stock rebounded the next day after the sell-off. The recovery then faded, and the fifth close was below the close on 27 January.',
    source: 'Nasdaq closing prices · Yahoo Finance',
  },
  'anthropic-ipo': {
    title: 'Anthropic goes public',
    context: ['What Anthropic sells', 'Anthropic develops the Claude family of AI models. It sells access through subscriptions and lets developers and companies use its models through an API. Funding the computing power to run those services is an important part of the business.'],
    clues: [
      ['The IPO is priced at $83 a share', 'Anthropic sets the price for its Class A shares in the initial public offering. This is the offer price before trading starts on Nasdaq on 19 November. It gives you a reference point for the first closing prices on the exchange.', 'IPO price'],
      ['A separate placement is planned for partners', 'The preliminary prospectus describes commitments by several technology companies. Those partners are buying Class N shares in a placement linked to the IPO. Their funding commitments are separate from the price investors pay for Class A shares on the exchange.', 'Strategic investors', 'Anthropic · preliminary prospectus'],
    ],
    explanation: 'The chart starts with the first quoted close, on 19 November. After the prediction date, the stock first fell below the IPO price, then recovered.',
    source: 'Nasdaq closing prices · filing with the SEC',
  },
  'schneider-data-centers': {
    title: 'Schneider and the data centre boom',
    context: ['What Schneider Electric sells', 'Schneider Electric sells equipment and software for energy management and industrial automation. Its customers include factories, buildings and data centres. At data centres, its equipment helps distribute electricity and manage cooling.'],
    clues: [
      ['Energy management drives sales growth', 'The group reports a 9% rise in sales on a like-for-like basis. Data centres support the energy management business, and the company keeps its full-year targets. The release points to where demand is strong, while the targets show what management expects for the full year.', 'Quarterly update'],
      ['Schneider works with NVIDIA on AI data centres', 'Schneider describes its work with NVIDIA and other partners to design large computing sites. Its contribution focuses on power and cooling. This highlights its exposure to AI investment beyond chip sales.', 'AI data centres'],
    ],
    explanation: 'The shares closed lower on 30 October despite the reported growth. The decline continued over the prediction window, with one rebound along the way.',
    source: 'Euronext Paris · unadjusted closing prices',
  },
  'lvmh-q1-2025': {
    title: 'Luxury under pressure after earnings',
    context: ['What LVMH sells', 'LVMH owns luxury brands such as Louis Vuitton and Dior in fashion and leather goods. It also sells wines and spirits, perfumes, watches and jewellery. Fashion and leather goods is its largest business by revenue, which makes the division’s sales especially important.'],
    clues: [
      ['Fashion and leather goods sales fall', 'LVMH reports first-quarter sales of €20.3 billion. Fashion and Leather Goods revenue falls 5% on a comparable basis. This figure helps distinguish changes in sales from the effects of exchange rates or changes in which businesses are included.', 'Quarterly sales'],
      ['Washington changes some tariff rates', 'The order temporarily suspends country-specific rates for many trading partners and changes the treatment of China. For a group that manufactures and sells in several countries, tariffs depend on where products come from and where they are sold. The impact can differ by brand.', 'Tariffs', 'White House'],
    ],
    explanation: 'After the 15 April sell-off, the shares fell again in the next session before recovering. Euronext market holidays are excluded from the five-session window.',
    source: 'Euronext Paris · unadjusted closing prices',
  },
  "nvidia-resultats-2024": {
    title: "NVIDIA announces a stock split",
    context: ["About NVIDIA", "NVIDIA designs graphics processors for gaming and high-performance computing. Its accelerators train and run AI models in data centres."],
    clues: [
      ["AI computing drives sales", "Data centre revenue reached $22.6 billion. Its year-on-year growth shows why this division matters to the case.", "Data centres"],
      ["Ten shares for one", "NVIDIA plans to multiply its share count by ten. The split alone divides the price per share by ten and leaves the total value of a holding unchanged.", "Stock split"],
    ],
    explanation: "The first session closes +2.57% from the starting point. The fifth ends +5.62%. The split did not take effect until June. The five-session gain reflects a change in the stock’s valuation.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "jpmorgan-marge-2024": {
    title: "JPMorgan and the cost of money",
    context: ["About JPMorgan Chase", "JPMorgan Chase takes deposits, makes loans and helps companies access capital markets. Interest rates affect both lending income and funding costs."],
    clues: [
      ["The bank reports quarterly profit", "JPMorgan reports net income of $13.4 billion. The total combines several businesses, including lending, banking services and markets.", "Earnings"],
      ["Net interest income gives another reference point", "The presentation separates net interest income from other revenue. It reflects interest collected on assets and interest paid for funding.", "Net interest income"],
    ],
    explanation: "The first session closes +0.05% from the starting point. The fifth ends +1.65%. The rebound after earnings shows how a five-session window can give a different result from the initial response.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "tesla-modeles-2024": {
    title: "Tesla plans lower-priced models",
    context: ["About Tesla", "Tesla sells electric vehicles and energy storage systems. Vehicle volumes, pricing and factory costs influence automotive margins."],
    clues: [
      ["Tesla delivers about 387,000 vehicles", "The manufacturer produced more vehicles than it delivered during the quarter. Deliveries give an early reading on sales ahead of the financial results.", "Deliveries"],
      ["The lower-priced vehicle plan takes shape", "The quarterly update discusses more affordable models and the use of existing production lines. The planned timetable and actual sales are separate milestones.", "Model range"],
    ],
    explanation: "The first session closes +4.97% from the starting point. The fifth ends +11.02%. The rebound continued after the 24 April session, despite the weaker deliveries reported earlier that month.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "apple-vision-2024": {
    title: "Apple launches Vision Pro",
    context: ["About Apple", "Apple sells devices such as the iPhone and Mac, alongside digital services. Vision Pro adds a new type of device to that ecosystem."],
    clues: [
      ["The headset comes to the US", "Apple sets the US launch for 2 February, starting at $3,499. That puts the device in a premium price segment.", "Product"],
      ["Apple reports earnings ahead of launch", "Quarterly revenue rose 2% year on year and earnings per share rose 16%. The figures describe the existing business before headset sales began.", "Earnings"],
    ],
    explanation: "The first session closes +0.98% from the starting point. The fifth ends +1.61%. The move measures Apple’s whole business. It cannot tell us how many headsets were sold.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "obligations-fed-decembre-2024": {
    title: "The Fed cuts rates in December",
    context: ["About iShares Treasury Bond ETF", "TLT is an exchange-traded fund holding US Treasury bonds with more than twenty years to maturity. Their prices are sensitive to changes in long-term rates."],
    clues: [
      ["The Fed cuts by a quarter point", "The central bank lowers its policy range to 4.25–4.50%. The decision concerns a short-term rate, while the fund holds long-term debt.", "Policy rate"],
      ["The projected path for 2025 changes", "The median projection for the end of 2025 rises from 3.4% in September to 3.9%. Expected future rates can weigh on bond prices even when the current rate falls.", "Projections"],
    ],
    explanation: "The first session closes -1.51% from the starting point. The fifth ends -1.50%. TLT fell despite the policy-rate cut. Long-duration bond funds remain sensitive to expectations for rates years ahead.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "disney-streaming-2024": {
    title: "Disney takes stock of streaming",
    context: ["About Disney", "Disney runs theme parks, produces films and sells streaming subscriptions. Content costs and customer acquisition can absorb growth in subscription revenue."],
    clues: [
      ["Entertainment streaming turns profitable", "Disney reports operating profit from its direct-to-consumer entertainment services. The scope of that measure matters when interpreting streaming as a whole.", "Streaming"],
      ["Management discusses the path to profitability", "Management keeps its target of profitability for the combined streaming business in the fourth fiscal quarter. The reported results and the target refer to different periods.", "Outlook"],
    ],
    explanation: "The first session closes +0.05% from the starting point. The fifth ends -0.04%. The sharp drop on 7 May was already in the starting price. The result measures what happened afterwards.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "amd-centres-donnees-2024": {
    title: "AMD bets on data centres",
    context: ["About AMD", "AMD designs processors for PCs, consoles and servers. Its Instinct chips compete in the same AI accelerator market as some NVIDIA chips."],
    clues: [
      ["AMD unveils the MI325X accelerator", "The chip targets data centres and AI workloads. A product announcement shows what is coming, while sales reveal commercial adoption.", "AI products"],
      ["Data centre revenue sets a record", "The division reaches $3.5 billion in quarterly revenue. The release separates that growth driver from gaming and embedded products.", "Earnings"],
    ],
    explanation: "The first session closes -3.05% from the starting point. The fifth ends -2.36%. The results show divisions moving at different speeds. The share price reflects the market’s view of the entire company.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "walmart-commerce-2024": {
    title: "Walmart gains speed online",
    context: ["About Walmart", "Walmart sells consumer goods in stores and online. Its physical network also supports pickup and delivery."],
    clues: [
      ["Global online sales rise 27%", "Walmart points to store-fulfilled orders and marketplace sales. Its shops therefore also help it grow its digital business.", "Online sales"],
      ["Walmart raises its full-year outlook", "The presentation updates full-year sales and adjusted earnings guidance. Those targets give investors another benchmark alongside the published results.", "Guidance"],
    ],
    explanation: "The first session closes +0.67% from the starting point. The fifth ends +5.44%. The rise extended beyond earnings day. The five sessions include both the market digesting the results and other news.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "boeing-max-2024": {
    title: "Boeing faces a production cap",
    context: ["About Boeing", "Boeing makes commercial aircraft and defence equipment. In civil aviation, production and delivery delays can affect when cash comes in."],
    clues: [
      ["The FAA halts MAX production expansion", "The US regulator says it will not allow an expansion until quality issues are resolved. That cap limits Boeing’s ability to speed up deliveries.", "Production"],
      ["Inspections provide a path back to service", "The FAA describes checks for the grounded aircraft. Returning them to service concerns planes already delivered, while the cap affects future production.", "Inspections"],
    ],
    explanation: "The first session closes +1.78% from the starting point. The fifth ends +3.93%. The stock can rebound while a production cap remains in place. Returning aircraft to service and delivering new ones are separate issues.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "alphabet-dividende-2024": {
    title: "Alphabet introduces a dividend",
    context: ["About Alphabet", "Alphabet includes Google, YouTube and a cloud computing business. Advertising funds much of the group, while data centres require substantial investment."],
    clues: [
      ["Alphabet reports sales and margins", "The group reports $80.5 billion in revenue and a 32% operating margin. Those figures provide a reference for the quarter’s profitability.", "Earnings"],
      ["The board approves 20 cents per share", "The first dividend is approved for all three share classes. The decision introduces a regular cash payment to shareholders alongside buybacks.", "Dividend"],
    ],
    explanation: "The first session closes -3.33% from the starting point. The fifth ends -2.71%. The price retreated after its 26 April jump. The start of a dividend and the five-session move describe different things.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "goldman-trading-2024": {
    title: "Goldman Sachs and the return of dealmaking",
    context: ["About Goldman Sachs", "Goldman Sachs advises companies, arranges securities offerings and trades in financial markets. Advisory and underwriting fees depend on the volume and size of deals."],
    clues: [
      ["Earnings reach $8.40 per share", "The firm improves earnings from the same quarter of 2023. The results also break down the contributions of its businesses.", "Earnings"],
      ["Underwriting fees improve", "The results and their presentation distinguish investment banking fees from trading. Debt issuance tells a different part of the story from trading profits.", "Investment banking"],
    ],
    explanation: "The first session closes +1.43% from the starting point. The fifth ends -0.78%. The reported profit covers the previous quarter. Fees from future deals are still uncertain.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "netflix-abonnes-2025": {
    title: "Netflix crosses 300 million",
    context: ["About Netflix", "Netflix sells video subscriptions globally and offers an ad-supported plan. Revenue depends on subscriber numbers, pricing and advertising."],
    clues: [
      ["Netflix passes 300 million memberships", "Nearly 19 million net paid memberships were added during the quarter. The letter shows year-end momentum and sets out the outlook.", "Subscriptions"],
      ["Management discusses price increases", "Netflix raises some prices in several markets, including the US. Higher prices can lift revenue per customer, while cancellations can reduce the benefit.", "Prices"],
    ],
    explanation: "The first session closes +3.24% from the starting point. The fifth ends +2.53%. The first session after the shareholder letter is already reflected in the starting price. The prediction begins after that initial move.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "ford-pro-2024": {
    title: "Ford Pro supports the group",
    context: ["About Ford", "Ford sells passenger cars and commercial vehicles. Ford Pro serves commercial fleets, while Model e focuses on electric vehicles."],
    clues: [
      ["Ford Pro revenue grows 13%", "The commercial division grows and its paid software subscriptions rise. Fleet services can generate revenue after the vehicle sale.", "Fleets"],
      ["Ford updates its annual target", "The carmaker expects about $10 billion in adjusted operating earnings for the year. Expected electric-vehicle losses weigh on that target despite Ford Pro’s contribution.", "Guidance"],
    ],
    explanation: "The first session closes +0.58% from the starting point. The fifth ends +1.83%. The initial disappointment is visible on the chart. The result measures the move from that lower close.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "pfizer-releve-2024": {
    title: "Pfizer raises its outlook",
    context: ["About Pfizer", "Pfizer develops and sells medicines and vaccines. Seasonal orders and sales of treatments can shift revenue sharply from quarter to quarter."],
    clues: [
      ["COVID products support revenue", "The release separates sales of Comirnaty and Paxlovid. That breakdown helps distinguish their contribution from growth in the rest of the portfolio.", "Sales"],
      ["Pfizer revises its 2024 targets", "Pfizer raises its ranges for annual revenue and adjusted earnings. The revision gives a view of the rest of the year alongside the quarter that has ended.", "Guidance"],
    ],
    explanation: "The first session closes +0.21% from the starting point. The fifth ends -1.65%. The price fell over the window despite higher guidance. The five sessions capture the whole stock, beyond the performance of COVID products.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "microsoft-azure-2025": {
    title: "Microsoft and the cost of AI",
    context: ["About Microsoft", "Microsoft sells software and digital services. Through Azure it rents computing power and storage to businesses from its data centres."],
    clues: [
      ["Azure and other cloud services grow 31%", "Microsoft reports that year-on-year rate for Azure and other cloud services. Its scope is narrower than Microsoft’s overall cloud business.", "Azure"],
      ["Infrastructure costs weigh on margins", "Management says building AI infrastructure contributed to lower cloud gross margin. Demand growth and the cost of adding capacity both matter.", "Margin"],
    ],
    explanation: "The first session closes +0.02% from the starting point. The fifth ends +0.20%. The 30 January drop is already in the starting price. The result covers the five closes after that initial earnings reaction.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "coinbase-volume-2024": {
    title: "Coinbase rides a trading rebound",
    context: ["About Coinbase", "Coinbase operates a cryptocurrency exchange and also sells custody and subscription services. The chart follows Coinbase stock, whose revenues depend partly on user activity."],
    clues: [
      ["Trading boosts revenue", "The company reports higher transaction revenue for the quarter. Fees depend on volumes and the types of clients placing orders.", "Transactions"],
      ["Custody and subscriptions diversify revenue", "The letter also details subscription and services revenue. Those revenues give investors another benchmark when trading volumes shift.", "Services"],
    ],
    explanation: "The first session closes +1.65% from the starting point. The fifth ends -10.00%. Reported fees describe the previous quarter. The share price can then move with expectations for future trading volumes.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "gm-perspectives-2025": {
    title: "General Motors sets its 2025 targets",
    context: ["About General Motors", "General Motors sells vehicles under brands including Chevrolet and Cadillac. Margins vary with pricing, model mix, production costs and financing."],
    clues: [
      ["GM reports $187 billion in annual revenue", "The group publishes both fourth-quarter and full-year results. That record provides a starting point for judging its 2025 targets.", "Earnings"],
      ["Management explains its priorities for 2025", "The letter discusses the vehicle mix and expected improvements in the electric business. Future earnings remain sensitive to production rates and pricing.", "Outlook"],
    ],
    explanation: "The first session closes -0.52% from the starting point. The fifth ends -2.94%. Annual guidance and past results are separate pieces of information. Here, the share price fell further after the prediction date.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "meta-depenses-ia-2024": {
    title: "Meta steps up AI spending",
    context: ["About Meta", "Meta operates Facebook, Instagram and WhatsApp. Advertising provides most of its revenue, while AI infrastructure requires substantial investment."],
    clues: [
      ["Meta reports higher revenue", "Quarterly revenue rises 27% year on year. The release also reports the number of ad impressions and the average ad price, two distinct drivers.", "Advertising"],
      ["Meta plans to invest more", "The results accompany a higher capital expenditure range. Additional computing capacity costs money before it can generate new revenue.", "Investment"],
    ],
    explanation: "The first session closes +0.43% from the starting point. The fifth ends +0.07%. The sharp drop after earnings is already in the starting price. A near-zero final result does not mean that initial drop was recovered.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "adobe-abonnements-2024": {
    title: "Adobe reports its recurring revenue",
    context: ["About Adobe", "Adobe makes creative and document software, including Photoshop and Acrobat. Subscriptions and renewals are central to its revenue."],
    clues: [
      ["Adobe announces a record quarter", "Revenue reaches $5.41 billion. The segment figures help explain growth in creative and document tools.", "Earnings"],
      ["Adobe discusses its subscription target", "Management discusses recurring revenue and targets for the next quarter. This subscription metric gives a different reading from revenue already recognised.", "Recurring revenue"],
    ],
    explanation: "The first session closes -2.86% from the starting point. The fifth ends -2.71%. The decline after the prediction adds to the drop in the session after the release. Record sales describe the past, while the price also reflects expectations.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
  "amazon-aws-change-2025": {
    title: "Amazon balances cloud growth and currency effects",
    context: ["About Amazon", "Amazon operates an online marketplace and a large logistics network. AWS supplies on-demand computing services to businesses."],
    clues: [
      ["AWS sales rise 19%", "Amazon reports AWS separately from its retail operations. Cloud growth can therefore be examined apart from the retail business.", "AWS"],
      ["Amazon quantifies a currency headwind", "For the next quarter Amazon expects a roughly $2.1 billion currency headwind to sales. Sales in foreign currencies are worth less when converted if the dollar strengthens.", "Guidance"],
    ],
    explanation: "The first session closes +1.74% from the starting point. The fifth ends -0.21%. Exchange rates affect consolidated sales guidance. The small five-session move does not isolate the effect of currencies or AWS.",
    source: 'Yahoo Finance · split-adjusted closing prices',
  },
};

export function dossierCopy(episode, language) {
  const translation = language === 'en' ? englishDossiers[episode.id] : null;
  if (!translation) return episode;
  return {
    ...episode,
    caseTitle: translation.title,
    company: translation.company ?? episode.company,
    context: [...translation.context, episode.context[2]],
    clues: episode.clues.map(([publisher, date, , , url], index) => {
      const [headline, body, label, publisherName] = translation.clues[index];
      return [publisherName ?? publisher, date, headline, body, url, label];
    }),
    explanation: translation.explanation,
    source: { ...episode.source, name: translation.source },
    afterSource: episode.afterSource && { ...episode.afterSource, name: translation.afterSource },
  };
}
