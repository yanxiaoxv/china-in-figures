// main.js — the hash router. Each section is a route; the route renders
// into <main id="app">, the matching nav link is marked current, and the
// controls the page declares are wired here: the Economy chart toggle and
// the Regions table sorting.

import {
  overviewPage, populationPage, economyPage, pricesPage, workTradePage,
  regionsPage, sourcesPage, provinceRows,
} from './pages.js';
import { PROVINCES } from './data.js';

const ROUTES = {
  '/': { title: 'Overview', render: overviewPage },
  '/population': { title: 'Population', render: populationPage },
  '/economy': { title: 'Economy', render: economyPage },
  '/prices': { title: 'Prices & incomes', render: pricesPage },
  '/work-trade': { title: 'Work & trade', render: workTradePage },
  '/regions': { title: 'Regions', render: regionsPage },
  '/about': { title: 'Sources', render: sourcesPage },
};

const app = document.getElementById('app');

function routeFromHash() {
  const path = location.hash.replace(/^#/, '');
  return Object.hasOwn(ROUTES, path) ? path : '/';
}

// Economy page: swap between the annual-growth chart and the 2024
// quarters chart. Both are rendered up front; the toggle only shows one.
function wireEconomyToggle() {
  const buttons = app.querySelectorAll('[data-econ-view]');
  if (buttons.length === 0) return;
  const panels = {
    annual: document.getElementById('econ-annual'),
    quarters: document.getElementById('econ-quarters'),
  };
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const view = button.dataset.econView;
      for (const b of buttons) {
        const active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      }
      panels.annual.hidden = view !== 'annual';
      panels.quarters.hidden = view !== 'quarters';
    });
  }
}

// Regions page: clicking a column heading sorts the table by that column,
// descending first, then ascending on a second click.
function wireRegionSorting() {
  const tbody = document.getElementById('province-rows');
  if (!tbody) return;
  let currentKey = 'gdpTn';
  let descending = true;
  const buttons = app.querySelectorAll('[data-sort]');
  const paint = () => {
    const sorted = [...PROVINCES].sort((a, b) =>
      descending ? b[currentKey] - a[currentKey] : a[currentKey] - b[currentKey]);
    tbody.innerHTML = provinceRows(sorted);
    for (const b of buttons) {
      const active = b.dataset.sort === currentKey;
      b.setAttribute('aria-pressed', String(active));
      const mark = b.querySelector('.sort-mark');
      if (mark) mark.textContent = active ? (descending ? '↓' : '↑') : '';
    }
  };
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.sort;
      if (key === currentKey) {
        descending = !descending;
      } else {
        currentKey = key;
        descending = true;
      }
      paint();
    });
  }
}

function render() {
  const path = routeFromHash();
  const route = ROUTES[path];
  app.innerHTML = route.render();
  document.title = path === '/'
    ? 'China in Figures — National Statistics Explorer'
    : `${route.title} · China in Figures`;
  for (const link of document.querySelectorAll('.main-nav a')) {
    const active = link.dataset.route === path;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  wireEconomyToggle();
  wireRegionSorting();
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
