// charts.js — small hand-rolled SVG charts. No library: each helper turns a
// list of numbers into an inline <svg> string with labelled values, a light
// grid, and a text alternative (an aria-label on the graphic plus a
// visually-hidden list of the same figures for screen readers).

function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// The screen-reader twin of a chart: the same figures as a plain list.
function hiddenData(points, format) {
  const items = points.map((p) => `<li>${esc(p.label)}: ${esc(format(p))}</li>`).join('');
  return `<ul class="visually-hidden">${items}</ul>`;
}

function figure(svg, caption, hidden) {
  return `<figure class="chart">${svg}<figcaption>${esc(caption)}</figcaption>${hidden}</figure>`;
}

// Vertical bars. points: [{ label, value, display }]. Bars rise from a
// baseline; the value text sits above each bar, the label below it.
export function barChart({ title, caption, points, max = null, barClass = 'c-bar' }) {
  const W = 640, H = 300, top = 34, bottom = 30, left = 8, right = 8;
  const peak = max ?? Math.max(...points.map((p) => p.value)) * 1.12;
  const plotH = H - top - bottom;
  const step = (W - left - right) / points.length;
  const barW = Math.min(72, step * 0.58);
  let grid = '';
  for (const f of [0.25, 0.5, 0.75, 1]) {
    const y = top + plotH * (1 - f);
    grid += `<line class="c-grid" x1="${left}" y1="${y.toFixed(1)}" x2="${W - right}" y2="${y.toFixed(1)}"/>`;
  }
  const bars = points.map((p, i) => {
    const h = (p.value / peak) * plotH;
    const x = left + step * i + (step - barW) / 2;
    const y = top + plotH - h;
    return `<rect class="${barClass}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4"/>`
      + `<text class="c-value" x="${(x + barW / 2).toFixed(1)}" y="${(y - 8).toFixed(1)}" text-anchor="middle">${esc(p.display)}</text>`
      + `<text class="c-label" x="${(x + barW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>`;
  }).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" preserveAspectRatio="xMidYMid meet">${grid}`
    + `<line class="c-axis" x1="${left}" y1="${top + plotH}" x2="${W - right}" y2="${top + plotH}"/>${bars}</svg>`;
  return figure(svg, caption, hiddenData(points, (p) => p.display));
}

// A line with dots. The y domain is fitted to the data with padding, and
// three tick labels are drawn so a nearly-flat series (population) still
// reads honestly. points: [{ label, value, display, tick }] where tick is
// the formatted value used in the hidden list.
export function lineChart({ title, caption, points, formatTick }) {
  const W = 640, H = 300, top = 30, bottom = 30, left = 52, right = 16;
  const values = points.map((p) => p.value);
  const rawMin = Math.min(...values), rawMax = Math.max(...values);
  const pad = (rawMax - rawMin || 1) * 0.35;
  const min = rawMin - pad, max = rawMax + pad;
  const plotW = W - left - right, plotH = H - top - bottom;
  const x = (i) => left + (plotW * i) / (points.length - 1);
  const y = (v) => top + plotH * (1 - (v - min) / (max - min));
  let grid = '';
  for (const f of [0, 0.5, 1]) {
    const v = min + (max - min) * f;
    const gy = y(v);
    grid += `<line class="c-grid" x1="${left}" y1="${gy.toFixed(1)}" x2="${W - right}" y2="${gy.toFixed(1)}"/>`
      + `<text class="c-tick" x="${left - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end">${esc(formatTick(v))}</text>`;
  }
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = points.map((p, i) =>
    `<circle class="c-dot" cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5"/>`
    + `<text class="c-value" x="${x(i).toFixed(1)}" y="${(y(p.value) - 12).toFixed(1)}" text-anchor="middle">${esc(p.display)}</text>`
    + `<text class="c-label" x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${esc(p.label)}</text>`,
  ).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" preserveAspectRatio="xMidYMid meet">${grid}`
    + `<path class="c-line" d="${path}"/>${dots}</svg>`;
  return figure(svg, caption, hiddenData(points, (p) => p.display));
}

// A donut of shares that add to 100. parts: [{ name, share, detail }].
// Returns the graphic plus a legend list with each part's own figures.
export function donutChart({ title, caption, parts, centreLabel }) {
  const size = 240, r = 92, c = 2 * Math.PI * r, cx = size / 2, cy = size / 2;
  let offset = 0;
  const segs = parts.map((p, i) => {
    const len = (p.share / 100) * c;
    const el = `<circle class="seg seg-${i + 1}" cx="${cx}" cy="${cy}" r="${r}" `
      + `stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"/>`;
    offset += len;
    return el;
  }).join('');
  const svg = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(title)}">`
    + `<g transform="rotate(-90 ${cx} ${cy})">${segs}</g>`
    + `<text class="c-centre" x="${cx}" y="${cy - 4}" text-anchor="middle">${esc(centreLabel)}</text>`
    + `<text class="c-centre-sub" x="${cx}" y="${cy + 18}" text-anchor="middle">of GDP, 2024</text></svg>`;
  const legend = `<ul class="legend">${parts.map((p, i) =>
    `<li><span class="swatch seg-bg-${i + 1}" aria-hidden="true"></span>`
    + `<span class="legend-name">${esc(p.name)}</span>`
    + `<span class="legend-value">${esc(p.detail)}</span></li>`).join('')}</ul>`;
  const hidden = hiddenData(parts.map((p) => ({ label: p.name, detail: p.detail })), (p) => p.detail);
  return `<figure class="chart donut">${svg}${legend}<figcaption>${esc(caption)}</figcaption>${hidden}</figure>`;
}

// Horizontal bars for ranked values. points: [{ label, value, display }].
export function hBarChart({ title, caption, points, max = null }) {
  const peak = max ?? Math.max(...points.map((p) => p.value));
  const rows = points.map((p) => {
    const w = Math.max(1.5, (p.value / peak) * 100);
    return `<div class="hbar-row"><span class="hbar-name">${esc(p.label)}</span>`
      + `<span class="hbar-track"><span class="hbar-fill" style="width:${w.toFixed(1)}%"></span></span>`
      + `<span class="hbar-value">${esc(p.display)}</span></div>`;
  }).join('');
  const hidden = hiddenData(points, (p) => p.display);
  return `<figure class="chart hbars" role="img" aria-label="${esc(title)}">${rows}<figcaption>${esc(caption)}</figcaption>${hidden}</figure>`;
}

// One stacked bar of two or more shares (urban vs rural, age groups).
// parts: [{ name, share, detail }].
export function shareBar({ title, parts }) {
  const segs = parts.map((p, i) =>
    `<span class="share-seg seg-bg-${i + 1}" style="width:${p.share}%" `
    + `aria-hidden="true"></span>`).join('');
  const legend = `<ul class="legend">${parts.map((p, i) =>
    `<li><span class="swatch seg-bg-${i + 1}" aria-hidden="true"></span>`
    + `<span class="legend-name">${esc(p.name)}</span>`
    + `<span class="legend-value">${esc(p.detail)}</span></li>`).join('')}</ul>`;
  const hidden = hiddenData(parts.map((p) => ({ label: p.name, detail: p.detail })), (p) => p.detail);
  return `<div class="sharebar" role="img" aria-label="${esc(title)}"><div class="share-track">${segs}</div>${legend}${hidden}</div>`;
}
