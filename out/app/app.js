// Deal finder logic: renders the deal grid, wires search, category, store,
// discount and sort controls, and keeps the visible count honest.
// All data comes from deals.js — nothing is fetched from the network.
import { DEALS, CATEGORIES, STORES, DISCOUNT_FILTERS, CHECKED_AT, CHECKED_NOTE, discountOf, verdictClass } from "./deals.js";

const grid = document.getElementById("deal-grid");
const countEl = document.getElementById("result-count");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category-filter");
const storeEl = document.getElementById("store-filter");
const discountEl = document.getElementById("discount-filter");
const sortEl = document.getElementById("sort");
const emptyEl = document.getElementById("empty-state");
const checkedEl = document.getElementById("checked-note");
const statsEl = document.getElementById("stats-bar");

const ICONS = {
  earbuds: "M12 4a3 3 0 0 1 3 3v5a4 4 0 0 1-8 0V7a3 3 0 0 1 3-3z M11 18h2 M12 22v-2",
  laptop: "M4 6h16v10H4z M2 20h20",
  headphones: "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v6H4z M17 14h3v6h-3z",
  watch: "M9 3h6 M9 21h6 M8 3l-1 4v10l1 4 M16 3l1 4v10l-1 4 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  ereader: "M6 3h12v18l-3-2-3 2-3-2-3 2z M9 8h6",
  phone: "M8 3h8v18H8z M11 18h2",
  console: "M6 8h12a4 4 0 0 1 4 4v2a3 3 0 0 1-5 2l-2-1h-6l-2 1a3 3 0 0 1-5-2v-2a4 4 0 0 1 4-4z M8 11h2 M15 11h2 M15 14h2",
  tv: "M3 5h18v12H3z M9 21h6 M12 17v4",
  vacuum: "M4 20l6-12 M10 8l3 2 M13 10l4-2 M17 8l3 4 M5 21h14",
  mixer: "M6 4h12v3H6z M9 7v6a4 4 0 0 0 8 0V7 M17 12h3v6h-3",
  beauty: "M12 3v6 M8 9h8l-1 12H9z M10 13h4",
  toy: "M5 5h14v14H5z M9 9h6v6H9z M12 5v14 M5 12h14",
  tag: "M4 4h7l9 9-7 7-9-9z M8 8h2"
};

function iconSvg(kind) {
  const path = ICONS[kind] || ICONS.tag;
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
}

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

function cardHtml(deal) {
  const pct = discountOf(deal);
  const saved = deal.usual - deal.sale;
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<div class="card-art art-' + verdictClass(deal.verdict) + '">' + iconSvg(deal.icon) +
    '<span class="badge">-' + pct + '%</span></div>' +
    '<div class="card-body">' +
    '<div class="card-meta"><span class="store">' + deal.store + '</span><span class="cat">' + deal.category + '</span></div>' +
    '<h3>' + deal.name + '</h3>' +
    '<div class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="save">Save ' + money(saved) + '</span></div>' +
    '<p class="verdict verdict-' + verdictClass(deal.verdict) + '">' + deal.verdict + ' — ' + deal.evidence + '</p>' +
    '<p class="note">' + deal.note + '</p>' +
    '<p class="checked">Checked ' + CHECKED_AT + ' · ' + deal.source + '</p>' +
    '<a class="cta" href="' + deal.link + '" target="_blank" rel="noopener">View deal at ' + deal.store + ' &rarr;</a>' +
    '</div></article>'
  );
}

function fillSelect(el, values) {
  values.forEach(function (v) {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v;
    el.appendChild(o);
  });
}

function currentFilters() {
  return {
    q: searchEl.value.trim().toLowerCase(),
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: Number(discountEl.value),
    sort: sortEl.value
  };
}

export function filterDeals(list, f) {
  return list.filter(function (d) {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountOf(d) < f.minDiscount) return false;
    if (f.q && (d.name + " " + d.store + " " + d.category).toLowerCase().indexOf(f.q) === -1) return false;
    return true;
  });
}

export function sortDeals(list, mode) {
  const copy = list.slice();
  if (mode === "discount") copy.sort(function (a, b) { return discountOf(b) - discountOf(a); });
  else if (mode === "price-asc") copy.sort(function (a, b) { return a.sale - b.sale; });
  else if (mode === "price-desc") copy.sort(function (a, b) { return b.sale - a.sale; });
  else if (mode === "savings") copy.sort(function (a, b) { return (b.usual - b.sale) - (a.usual - a.sale); });
  return copy;
}

function render() {
  const f = currentFilters();
  const shown = sortDeals(filterDeals(DEALS, f), f.sort);
  grid.innerHTML = shown.map(cardHtml).join("");
  const great = DEALS.filter(function (d) { return d.verdict === "Great deal"; }).length;
  const good = DEALS.filter(function (d) { return d.verdict === "Good deal"; }).length;
  countEl.textContent = shown.length + " of " + DEALS.length + " deals · " + great + " great deals · " + good + " good deals";
  emptyEl.hidden = shown.length !== 0;
  grid.hidden = shown.length === 0;
}

function buildStats() {
  const totalSaved = DEALS.reduce(function (s, d) { return s + (d.usual - d.sale); }, 0);
  const avg = Math.round(DEALS.reduce(function (s, d) { return s + discountOf(d); }, 0) / DEALS.length);
  const best = sortDeals(DEALS, "discount")[0];
  statsEl.innerHTML =
    '<div class="stat"><strong>' + DEALS.length + '</strong><span>verified deals</span></div>' +
    '<div class="stat"><strong>' + money(totalSaved) + '</strong><span>total savings if you bought one of each</span></div>' +
    '<div class="stat"><strong>' + avg + '%</strong><span>average discount</span></div>' +
    '<div class="stat"><strong>' + money(best.sale) + '</strong><span>deepest cut: ' + best.name + ' (-' + discountOf(best) + '%)</span></div>';
}

fillSelect(categoryEl, CATEGORIES);
fillSelect(storeEl, STORES);
DISCOUNT_FILTERS.forEach(function (d) {
  const o = document.createElement("option");
  o.value = String(d.min);
  o.textContent = d.label;
  discountEl.appendChild(o);
});
checkedEl.textContent = CHECKED_NOTE;
buildStats();
[searchEl, categoryEl, storeEl, discountEl, sortEl].forEach(function (el) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
});
document.getElementById("clear-filters").addEventListener("click", function () {
  searchEl.value = "";
  categoryEl.value = "All";
  storeEl.value = "All";
  discountEl.value = "0";
  sortEl.value = "discount";
  render();
  searchEl.focus();
});
render();
