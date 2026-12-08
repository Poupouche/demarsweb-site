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
