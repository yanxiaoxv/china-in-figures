// data.js — every figure the site shows lives in this one module, so a number
// can never drift between pages. Values are as published by the National
// Bureau of Statistics of China (NBS) in the Statistical Communiqué on
// National Economic and Social Development for 2024 (released 28 February
// 2025), unless an entry names another release. Money is in yuan (¥);
// "tn" reads trillion and "m" reads million.

export const META = {
  title: 'China in Figures',
  latestYear: 2024,
  mainSource: 'NBS, Statistical Communiqué 2024',
};

// The six cards at the top of the Overview page.
export const HEADLINES = [
  { label: 'Gross domestic product', value: '¥134.91 tn', sub: 'Up 5.0% on 2023', src: 'NBS, 2024' },
  { label: 'Population, year end', value: '1,408.28 m', sub: 'Down 1.39 m on the year', src: 'NBS, 2024' },
  { label: 'Disposable income per person', value: '¥41,314', sub: 'Up 5.3% nominal, 5.1% real', src: 'NBS, 2024' },
  { label: 'Surveyed urban unemployment', value: '5.1%', sub: 'Average for 2024', src: 'NBS, 2024' },
  { label: 'Consumer prices (CPI)', value: '+0.2%', sub: 'Change over 2024', src: 'NBS, 2024' },
  { label: 'Foreign trade in goods', value: '¥43.85 tn', sub: 'Up 5.0% on 2023', src: 'NBS / Customs, 2024' },
];

// Real GDP growth, per cent on the year before.
export const GDP_GROWTH = [
  { year: 2020, pct: 2.3 }, { year: 2021, pct: 8.4 }, { year: 2022, pct: 3.0 },
  { year: 2023, pct: 5.2 }, { year: 2024, pct: 5.0 },
];

// Real GDP growth by quarter of 2024, per cent on the same quarter of 2023.
export const GDP_QUARTERS_2024 = [
  { q: 'Q1', pct: 5.3 }, { q: 'Q2', pct: 4.7 }, { q: 'Q3', pct: 4.6 }, { q: 'Q4', pct: 5.4 },
];

// The three industries that add up to GDP, 2024.
export const SECTORS_2024 = [
  { name: 'Primary industry (farming, forestry, fishing)', valueTn: 9.14, share: 6.8 },
  { name: 'Secondary industry (industry & construction)', valueTn: 49.21, share: 36.5 },
  { name: 'Tertiary industry (services)', valueTn: 76.56, share: 56.7 },
];

export const ECONOMY_FACTS = [
  { label: 'Industrial value added', value: '+5.8%', note: 'Above-designated-size enterprises, 2024' },
  { label: 'Services value added', value: '+5.0%', note: 'Tertiary industry, 2024' },
  { label: 'Retail sales of consumer goods', value: '¥48.79 tn', note: 'Up 3.5% on 2023' },
  { label: 'Fixed-asset investment', value: '¥51.44 tn', note: 'Up 3.2%, excluding rural households' },
  { label: 'Real-estate development investment', value: '¥10.03 tn', note: 'Down 10.6% on 2023' },
  { label: 'Grain output', value: '706.5 Mt', note: 'First year above 700 million tonnes, up 1.6%' },
  { label: 'New-energy vehicle output', value: '12.89 m', note: 'Up 34.4% on 2023' },
  { label: 'Research & development spending', value: '¥3.61 tn', note: '2.68% of GDP in 2024' },
];

// Year-end population, millions of people.
export const POPULATION_TREND = [
  { year: 2020, m: 1411.78 }, { year: 2021, m: 1412.60 }, { year: 2022, m: 1411.75 },
  { year: 2023, m: 1409.67 }, { year: 2024, m: 1408.28 },
];

export const VITALS_2024 = [
  { label: 'Births', value: '9.54 m', note: 'Birth rate 6.77 per 1,000' },
  { label: 'Deaths', value: '10.93 m', note: 'Death rate 7.76 per 1,000' },
  { label: 'Natural change', value: '−1.39 m', note: 'Natural growth rate −0.99 per 1,000' },
  { label: 'Life expectancy', value: '79.0 years', note: 'National Health Commission, 2024' },
];

export const AGE_SHARES_2024 = [
  { name: 'Aged 0–15', share: 17.1, people: '239.94 m' },
  { name: 'Aged 16–59', share: 60.9, people: '857.98 m' },
  { name: 'Aged 60 and over', share: 22.0, people: '310.31 m' },
];

// Millions of people living in urban and in rural areas, end of 2024.
export const URBAN_RURAL_2024 = { urban: 943.50, rural: 464.78, urbanShare: 67.0 };

// Consumer prices, per cent change on the year before.
export const CPI_TREND = [
  { year: 2020, pct: 2.5 }, { year: 2021, pct: 0.9 }, { year: 2022, pct: 2.0 },
  { year: 2023, pct: 0.2 }, { year: 2024, pct: 0.2 },
];

// Disposable income per person, 2024, in yuan: the mean and the median.
export const INCOMES_2024 = [
  { group: 'All residents', mean: 41314, median: 34707 },
  { group: 'Urban residents', mean: 54188, median: 49302 },
  { group: 'Rural residents', mean: 23119, median: 19605 },
];

// Trade in goods, 2024: value in trillions of yuan, growth in per cent.
export const TRADE_2024 = [
  { name: 'Exports', valueTn: 25.45, pct: 7.1 },
  { name: 'Imports', valueTn: 18.39, pct: 2.3 },
];

export const WORK_FACTS = [
  { label: 'New urban jobs created', value: '12.56 m', note: 'Through 2024, above the annual target' },
  { label: 'Surveyed urban unemployment, year end', value: '5.1%', note: 'December 2024' },
  { label: 'Unemployment among 16–24s (excl. students)', value: '15.7%', note: 'December 2024, NBS monthly release' },
  { label: 'Rural migrant workers', value: '299.73 m', note: 'Up 0.7% on 2023' },
];

// Four numbers from other official releases that round out the year.
export const HIGHLIGHTS = [
  { label: 'High-speed rail in operation', value: '48,000 km', note: 'Year end 2024, China Railway' },
  { label: 'Average PM2.5 in major cities', value: '29.3 µg/m³', note: 'Prefecture-level and above, 2024' },
  { label: 'Total energy consumption', value: '5.96 bn tce', note: 'Up 4.3%; coal 53.2% of the mix' },
  { label: 'Express parcels delivered', value: '175.1 bn', note: 'Up 21.5% on 2023' },
];

// The ten largest provincial economies, 2024: GDP in trillions of yuan,
// real growth in per cent, resident population in millions. Source:
// provincial statistics bureaus' 2024 communiqués, as compiled by NBS
// regional releases.
export const PROVINCES = [
  { name: 'Guangdong', gdpTn: 14.16, growth: 3.5, popM: 127.80 },
  { name: 'Jiangsu', gdpTn: 13.70, growth: 5.8, popM: 85.26 },
  { name: 'Shandong', gdpTn: 9.86, growth: 5.7, popM: 100.80 },
  { name: 'Zhejiang', gdpTn: 9.01, growth: 5.5, popM: 66.70 },
  { name: 'Sichuan', gdpTn: 6.47, growth: 5.7, popM: 83.64 },
  { name: 'Henan', gdpTn: 6.36, growth: 5.1, popM: 97.85 },
  { name: 'Hubei', gdpTn: 6.00, growth: 5.8, popM: 58.34 },
  { name: 'Fujian', gdpTn: 5.78, growth: 5.5, popM: 41.93 },
  { name: 'Shanghai', gdpTn: 5.39, growth: 5.0, popM: 24.80 },
  { name: 'Beijing', gdpTn: 4.98, growth: 5.2, popM: 21.83 },
];

// Which release stands behind which page.
export const SOURCES = [
  { section: 'Overview, Economy, Prices & incomes, Work & trade', release: 'NBS, Statistical Communiqué on National Economic and Social Development 2024 (28 Feb 2025)' },
  { section: 'Population', release: 'NBS, Statistical Communiqué 2024, population chapter; National Health Commission for life expectancy' },
  { section: 'Regions', release: 'Provincial statistics bureaus, 2024 provincial communiqués' },
  { section: 'Trade', release: 'General Administration of Customs, 2024 trade release, via NBS communiqué' },
];
