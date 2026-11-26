// pages.js — one render function per section. Each returns the HTML for
// <main>; main.js puts it on the page and then wires the controls that
// page declares (the Economy chart toggle, the Regions table sorting).

import {
  HEADLINES, GDP_GROWTH, GDP_QUARTERS_2024, SECTORS_2024, ECONOMY_FACTS,
  POPULATION_TREND, VITALS_2024, AGE_SHARES_2024, URBAN_RURAL_2024,
  CPI_TREND, INCOMES_2024, TRADE_2024, WORK_FACTS, HIGHLIGHTS, PROVINCES,
  SOURCES,
} from './data.js';
import { barChart, lineChart, donutChart, hBarChart, shareBar } from './charts.js';

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pageHead(title, lede) {
  return `<div class="page-head"><h1>${esc(title)}</h1><p class="lede">${esc(lede)}</p></div>`;
}

function statCards(items) {
  return `<div class="card-grid">${items.map((f) =>
    `<article class="stat-card"><h3>${esc(f.label)}</h3>`
    + `<p class="stat-value">${esc(f.value)}</p>`
    + `<p class="stat-note">${esc(f.note ?? f.sub ?? '')}</p></article>`).join('')}</div>`;
}

function section(title, body) {
  return `<section class="block"><h2>${esc(title)}</h2>${body}</section>`;
}

export function overviewPage() {
  const cards = `<div class="card-grid headlines">${HEADLINES.map((h) =>
    `<article class="stat-card headline"><h3>${esc(h.label)}</h3>`
    + `<p class="stat-value">${esc(h.value)}</p>`
    + `<p class="stat-note">${esc(h.sub)}</p>`
    + `<p class="stat-src">${esc(h.src)}</p></article>`).join('')}</div>`;
  const growth = barChart({
    title: 'Real GDP growth 2020 to 2024, per cent',
    caption: 'Real GDP growth, per cent on the year before. Source: NBS.',
    points: GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.pct, display: `${g.pct.toFixed(1)}%` })),
  });
  const sectors = donutChart({
    title: 'Shares of GDP by industry, 2024',
    caption: 'Value added by industry as a share of GDP, 2024. Source: NBS.',
    centreLabel: '¥134.91 tn',
    parts: SECTORS_2024.map((s) => ({
      name: s.name,
      share: s.share,
      detail: `${s.share.toFixed(1)}% · ¥${s.valueTn.toFixed(2)} tn`,
    })),
  });
  const highlights = `<div class="highlight-strip">${HIGHLIGHTS.map((h) =>
    `<article class="highlight"><h3>${esc(h.label)}</h3>`
    + `<p class="stat-value">${esc(h.value)}</p>`
    + `<p class="stat-note">${esc(h.note)}</p></article>`).join('')}</div>`;
  return pageHead('China in 2024, at a glance',
    'The headline figures of the year, drawn from the National Bureau of Statistics’ 2024 communiqué — each with the release it came from.')
    + cards
    + `<div class="two-col">${section('Growth held at five per cent', growth)}${section('Services are more than half the economy', sectors)}</div>`
    + section('The year in four more numbers', highlights);
}

export function populationPage() {
  const trend = lineChart({
    title: 'Year-end population 2020 to 2024, millions',
    caption: 'Year-end population, millions. The population peaked in 2021 and has eased since. Source: NBS.',
    formatTick: (v) => v.toFixed(0),
    points: POPULATION_TREND.map((p) => ({
      label: String(p.year), value: p.m, display: p.m.toLocaleString('en-US', { minimumFractionDigits: 2 }),
    })),
  });
  const ages = shareBar({
    title: 'Population by age group, 2024',
    parts: AGE_SHARES_2024.map((a) => ({
      name: a.name, share: a.share, detail: `${a.share.toFixed(1)}% · ${a.people}`,
    })),
  });
  const urban = shareBar({
    title: 'Urban and rural residents, end of 2024',
    parts: [
      { name: 'Urban', share: URBAN_RURAL_2024.urbanShare, detail: `${URBAN_RURAL_2024.urbanShare.toFixed(1)}% · ${URBAN_RURAL_2024.urban.toFixed(2)} m` },
      { name: 'Rural', share: 100 - URBAN_RURAL_2024.urbanShare, detail: `${(100 - URBAN_RURAL_2024.urbanShare).toFixed(1)}% · ${URBAN_RURAL_2024.rural.toFixed(2)} m` },
    ],
  });
  return pageHead('Population',
    '1,408.28 million people at the end of 2024 — 1.39 million fewer than a year earlier, as deaths again outnumbered births.')
    + section('Five years of the headcount', trend)
    + section('Births, deaths and longer lives', statCards(VITALS_2024))
    + `<div class="two-col">${section('Who is how old', ages)}${section('Two in three live in towns and cities', urban)}</div>`;
}

export function economyPage() {
  const toggle = `<div class="toggle" role="group" aria-label="Choose the growth series">
      <button type="button" class="toggle-btn is-active" data-econ-view="annual" aria-pressed="true">Annual growth, 2020–24</button>
      <button type="button" class="toggle-btn" data-econ-view="quarters" aria-pressed="false">Quarters of 2024</button>
    </div>`;
  const annual = barChart({
    title: 'Real GDP growth by year, per cent',
    caption: 'Real GDP growth, per cent on the year before. Source: NBS.',
    points: GDP_GROWTH.map((g) => ({ label: String(g.year), value: g.pct, display: `${g.pct.toFixed(1)}%` })),
  });
  const quarters = barChart({
    title: 'Real GDP growth by quarter of 2024, per cent',
    caption: 'Real GDP growth in each quarter of 2024, per cent on the same quarter of 2023. Source: NBS.',
    points: GDP_QUARTERS_2024.map((g) => ({ label: g.q, value: g.pct, display: `${g.pct.toFixed(1)}%` })),
  });
  const sectorBar = shareBar({
    title: 'Shares of GDP by industry, 2024',
    parts: SECTORS_2024.map((s) => ({
      name: s.name, share: s.share, detail: `${s.share.toFixed(1)}% · ¥${s.valueTn.toFixed(2)} tn`,
    })),
  });
  const trade = hBarChart({
    title: 'Trade in goods, 2024, trillions of yuan',
    caption: 'Exports grew 7.1% and imports 2.3% in 2024. Source: General Administration of Customs.',
    points: TRADE_2024.map((t) => ({
      label: t.name, value: t.valueTn, display: `¥${t.valueTn.toFixed(2)} tn · +${t.pct.toFixed(1)}%`,
    })),
  });
  return pageHead('Economy',
    'GDP reached ¥134.91 trillion in 2024, up 5.0% in real terms — the official target, met, with a stronger finish than start.')
    + section('Growth, two ways of looking', `${toggle}<div id="econ-annual">${annual}</div><div id="econ-quarters" hidden>${quarters}</div>`)
    + section('What the economy is made of', sectorBar)
    + section('Eight more readings', statCards(ECONOMY_FACTS))
    + section('Selling to the world', trade);
}

export function pricesPage() {
  const cpi = lineChart({
    title: 'Consumer price inflation 2020 to 2024, per cent',
    caption: 'Consumer prices, per cent change on the year before. Inflation has run at 0.2% for two years. Source: NBS.',
    formatTick: (v) => v.toFixed(1),
    points: CPI_TREND.map((p) => ({
      label: String(p.year), value: p.pct, display: `${p.pct.toFixed(1)}%`,
    })),
  });
  const yuan = (n) => `¥${n.toLocaleString('en-US')}`;
  const incomeRows = INCOMES_2024.map((r) =>
    `<tr><th scope="row">${esc(r.group)}</th><td>${yuan(r.mean)}</td><td>${yuan(r.median)}</td>`
    + `<td>${(r.median / r.mean * 100).toFixed(0)}%</td></tr>`).join('');
  const table = `<div class="table-wrap"><table class="data-table">
      <caption>Disposable income per person, 2024. The median is what the person in the middle received. Source: NBS.</caption>
      <thead><tr><th scope="col">Group</th><th scope="col">Mean</th><th scope="col">Median</th><th scope="col">Median as share of mean</th></tr></thead>
      <tbody>${incomeRows}</tbody></table></div>`;
  const incomeBars = hBarChart({
    title: 'Mean disposable income per person, 2024, yuan',
    caption: 'Urban incomes run at about 2.3 times rural ones. Source: NBS.',
    points: INCOMES_2024.map((r) => ({ label: r.group, value: r.mean, display: yuan(r.mean) })),
  });
  return pageHead('Prices & incomes',
    'Prices barely moved in 2024 — up 0.2% for the second year running — while disposable incomes rose 5.3% in nominal terms.')
    + section('Inflation, five years', cpi)
    + section('What people take home', table + incomeBars);
}

export function workTradePage() {
  const trade = hBarChart({
    title: 'Trade in goods, 2024, trillions of yuan',
    caption: 'Total trade in goods was ¥43.85 trillion, up 5.0%. Source: General Administration of Customs.',
    points: TRADE_2024.map((t) => ({
      label: t.name, value: t.valueTn, display: `¥${t.valueTn.toFixed(2)} tn · +${t.pct.toFixed(1)}%`,
    })),
  });
  const surplus = `<div class="card-grid">
      <article class="stat-card"><h3>Total trade in goods</h3><p class="stat-value">¥43.85 tn</p><p class="stat-note">Up 5.0% on 2023</p></article>
      <article class="stat-card"><h3>Goods trade surplus</h3><p class="stat-value">¥7.06 tn</p><p class="stat-note">Exports minus imports, 2024</p></article>
      <article class="stat-card"><h3>Rural migrant workers</h3><p class="stat-value">299.73 m</p><p class="stat-note">Up 0.7% on 2023</p></article>
    </div>`;
  return pageHead('Work & trade',
    'The cities added 12.56 million jobs in 2024, more than the year’s target, and surveyed urban unemployment ended the year at 5.1%.')
    + section('The jobs ledger', statCards(WORK_FACTS))
    + section('Trade in goods', trade + surplus);
}

export function provinceRows(list) {
  return list.map((p) =>
    `<tr><th scope="row">${esc(p.name)}</th>`
    + `<td>${p.gdpTn.toFixed(2)}</td>`
    + `<td>${p.growth.toFixed(1)}%</td>`
    + `<td>${p.popM.toFixed(2)}</td></tr>`).join('');
}

export function regionsPage() {
  const chart = hBarChart({
    title: 'GDP of the ten largest provincial economies, 2024, trillions of yuan',
    caption: 'Guangdong, the largest provincial economy, passed ¥14 trillion in 2024. Source: provincial statistics bureaus.',
    points: PROVINCES.map((p) => ({
      label: p.name, value: p.gdpTn, display: `¥${p.gdpTn.toFixed(2)} tn`,
    })),
  });
  const table = `<div class="table-wrap"><table class="data-table" id="province-table">
      <caption>The ten largest provincial economies, 2024. Select a column heading to sort by it.</caption>
      <thead><tr>
        <th scope="col">Province</th>
        <th scope="col"><button type="button" class="sort-btn" data-sort="gdpTn" aria-pressed="true">GDP, ¥ tn <span class="sort-mark" aria-hidden="true">↓</span></button></th>
        <th scope="col"><button type="button" class="sort-btn" data-sort="growth" aria-pressed="false">Growth <span class="sort-mark" aria-hidden="true"></span></button></th>
        <th scope="col"><button type="button" class="sort-btn" data-sort="popM" aria-pressed="false">Population, m <span class="sort-mark" aria-hidden="true"></span></button></th>
      </tr></thead>
      <tbody id="province-rows">${provinceRows(PROVINCES)}</tbody></table></div>`;
  return pageHead('Regions',
    'Two coastal provinces — Guangdong and Jiangsu — account for more than a fifth of national output between them. Shandong holds the largest population of the ten.')
    + section('The biggest provincial economies', chart)
    + section('The table, sortable', table);
}

export function sourcesPage() {
  const list = `<dl class="source-list">${SOURCES.map((s) =>
    `<div class="source-row"><dt>${esc(s.section)}</dt><dd>${esc(s.release)}</dd></div>`).join('')}</dl>`;
  const methods = `<div class="prose">
      <p>Figures are reproduced as published, in the units of the original release: yuan at current
      prices for levels, per cent at constant prices where a release reports real growth. “Above-designated-size”
      industrial enterprises are those with annual revenue of ¥20 million or more. The surveyed urban
      unemployment rate covers people aged 16 and over in urban areas; the 16–24 rate excludes students.</p>
      <p>Provincial GDP and population come from each province’s own 2024 communiqué; provincial figures
      are as first published and may be revised by the bureaus that issued them. Life expectancy is the
      National Health Commission’s 2024 figure. Where a release gives a range or a rounded value, the site
      shows the headline number the release leads with.</p>
      <p>This explorer is an independent presentation of public statistics. It is not published by, and
      does not speak for, the National Bureau of Statistics of China.</p>
    </div>`;
  return pageHead('Sources & methods',
    'Every figure on this site names its release. These are the releases, and the conventions behind the numbers.')
    + section('The release behind each page', list)
    + section('How to read the numbers', methods);
}
