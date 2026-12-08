import { archiveEpisodesOn, dailyEpisodeOn } from './episodes.js';
import { messages } from './langues.js';
import { dossierCopy } from './dossiers-en.js';

const $ = (selector) => document.querySelector(selector);
const canvas = $('#chart');
const choices = $('#chart-choices');
const paris = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' });
const storage = 'le-rebond-historique-v1';
const languageStorage = 'le-rebond-language';
const scores = [100, 70, 35, 0, 0];
const params = new URLSearchParams(location.search);
const requested = params.get('defi');
let language, strings, dateFormat, historicalDate, chartDate, signed, quoteFormat;

const practice = archiveEpisodesOn(paris.format(new Date())).find((item) => item.id === requested) ?? null;
const dailyRequested = requested === 'jour';
let inDossier = false;
let played = load();
let day;
let episode;
let bands;
let selected = null;
let practiceEntry = null;
let inspected = 0;
let geometry;

const cut = () => episode.before.length - 1;
const basisPoints = () => episode.metric === 'basisPoints';
const unit = () => basisPoints() ? strings.basisPoints : '%';
const measure = (value) => `${signed.format(value)} ${unit()}`;
const dated = (date) => historicalDate.format(new Date(date));
const amount = (value) => {
  const suffix = episode.currency ?? (basisPoints() ? '%' : episode.sector.startsWith('Actions') ? '$' : '');
  return quoteFormat.format(value) + (suffix ? ' ' + suffix : '');
};
const base = () => episode.series[cut()].value;
const valueAt = (move) => basisPoints() ? base() + move / 100 : base() * (1 + move / 100);
const moveBetween = (value, previous) => basisPoints() ? Math.round((value - previous) * 100) : 100 * (value / previous - 1);

function preferredLanguage() {
  const requestedLanguage = params.get('lang');
  if (Object.hasOwn(messages, requestedLanguage)) return requestedLanguage;
  try { return localStorage.getItem(languageStorage) === 'en' ? 'en' : 'fr'; }
  catch { return 'fr'; }
}

function gameLink(id, fragment = '') {
  const url = new URL('./', location.href);
  if (id) url.searchParams.set('defi', id);
  url.searchParams.set('lang', language);
  url.hash = fragment;
  return url.href;
}

function applyLanguage(next) {
  language = Object.hasOwn(messages, next) ? next : 'fr';
  strings = messages[language];
  const { locale } = strings;
  dateFormat = new Intl.DateTimeFormat(locale, { timeZone: 'Europe/Paris', dateStyle: 'full' });
  historicalDate = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', dateStyle: 'medium' });
  chartDate = new Intl.DateTimeFormat(locale, { timeZone: 'UTC', day: 'numeric', month: 'short' });
  signed = new Intl.NumberFormat(locale, { maximumFractionDigits: 2, signDisplay: 'exceptZero' });
  quoteFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 5 });
  document.documentElement.lang = language;
  document.title = strings.title;
  $('meta[name="description"]').content = strings.description;
  $('#language').value = language;
  document.querySelectorAll('[data-text]').forEach((node) => { node.textContent = strings[node.dataset.text]; });
  document.querySelectorAll('[data-label]').forEach((node) => node.setAttribute('aria-label', strings[node.dataset.label]));
  $('#brand-home').href = gameLink();
  $('#back-home').href = gameLink();
  $('#archives-nav').href = gameLink(null, 'archives');
  $('#open-daily').href = gameLink('jour');
}

function ranges() {
  const [inner, outer] = basisPoints() ? [5, 15] : episode.sector.startsWith('Devises') ? [.5, 2] : [1, 3];
  const [sharpDrop, drop, stable, rise, sharpRise] = strings.bands;
  const range = (start, end) => `${signed.format(start)} ${strings.to} ${measure(end)}`;
  return [
    { title: sharpDrop, label: `${measure(-outer)} ${strings.orLess}`, short: `≤ ${measure(-outer)}`, low: -Infinity, high: -outer },
    { title: drop, label: range(-outer, -inner), short: drop, low: -outer, high: -inner },
    { title: stable, label: range(-inner, inner), short: stable, low: -inner, high: inner },
    { title: rise, label: range(inner, outer), short: rise, low: inner, high: outer },
    { title: sharpRise, label: `${measure(outer)} ${strings.orMore}`, short: `≥ ${measure(outer)}`, low: outer, high: Infinity },
  ];
}

function winningBand() {
  const move = episode.after.at(-1);
  if (move <= bands[0].high) return 0;
  if (move < bands[1].high) return 1;
  if (move <= bands[2].high) return 2;
  return move < bands[3].high ? 3 : 4;
}

function sourceLink(name, url) {
  const link = document.createElement('a');
  link.textContent = name;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage) ?? '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
}

function entryForView() {
  const entry = practice ? practiceEntry : played[day];
  return entry?.episode === episode.id && Number.isInteger(entry.guess) &&
    entry.guess >= 0 && entry.guess < bands.length ? entry : null;
}

function renderScore() {
  $('#total').textContent = `${quoteFormat.format(Object.values(played).reduce((sum, item) =>
    sum + (scores.includes(item?.points) ? item.points : 0), 0))} pts`;
}

function renderHome(rebuildArchives = false) {
  const daily = dailyEpisodeOn(day);
  const today = daily && dossierCopy(daily, language);
  renderScore();
  $('#daily-date').textContent = `${strings.daily} · ${dateFormat.format(new Date())}`;
  $('#daily-title').textContent = today?.caseTitle ?? strings.noDaily;
  $('#daily-meta').textContent = today ? `${today.company} · ${dated(today.cutoff)}` : strings.playArchives;
  $('.daily-instruction').hidden = !today;
  $('.daily-evidence').hidden = !today;
  $('#open-daily').hidden = !today;
  $('#open-daily').textContent = today && played[day]?.episode === today.id ? strings.reviewDaily : strings.openDaily;
  $('#daily-clues').replaceChildren(...(today?.clues ?? []).map(([, , headline]) => {
    const piece = document.createElement('li');
    piece.textContent = headline;
    return piece;
  }));
  const archive = $('#archive-list');
  if (!rebuildArchives) return;
  archive.replaceChildren(...archiveEpisodesOn(day).map((entry) => {
    const item = dossierCopy(entry, language);
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = gameLink(item.id);
    const timestamp = document.createElement('time');
    timestamp.dateTime = item.cutoff;
    timestamp.textContent = dated(item.cutoff);
    const title = document.createElement('strong');
    title.textContent = item.caseTitle;
    const subject = document.createElement('span');
    subject.className = 'archive-subject';
    subject.textContent = item.company;
    const description = document.createElement('span');
    description.append(title, subject);
    link.append(timestamp, description);
    row.append(link);
    return row;
  }));
}

function activateClue(index, focus = false) {
  const tabs = [...$('#clue-tabs').children];
  const panels = [...$('#clues').children];
  tabs.forEach((tab, position) => {
    const active = position === index;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    panels[position].hidden = !active;
  });
  if (focus) tabs[index].focus();
}

function renderClues(active = 0) {
  const [title, text, url] = episode.context;
  const items = [{ title, text, url, label: strings.context }, ...episode.clues.map(
    ([publisher, date, headline, body, source, label]) => ({ title: headline, text: body, url: source, label, publisher, date }),
  )];
  const tabs = $('#clue-tabs');
  const panels = $('#clues');
  tabs.replaceChildren();
  panels.replaceChildren();
  items.forEach((item, index) => {
    const tab = document.createElement('button');
    tab.id = `clue-tab-${index}`;
    tab.type = 'button';
    tab.dataset.clue = index;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `clue-panel-${index}`);
    tab.textContent = item.label;
    const panel = document.createElement('section');
    panel.id = `clue-panel-${index}`;
    panel.className = 'clue-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    if (item.date) {
      const meta = document.createElement('small');
      meta.textContent = `${item.publisher} · ${dated(item.date)}`;
      panel.append(meta);
    }
    const heading = document.createElement('h3');
    heading.textContent = item.title;
    const detail = document.createElement('p');
    detail.textContent = item.text;
    const link = sourceLink(item.date ? strings.original : strings.learn, item.url);
    link.setAttribute('aria-label', `${link.textContent} · ${item.title}`);
    panel.append(heading, detail, link);
    tabs.append(tab);
    panels.append(panel);
  });
  activateClue(active);
}

function showEpisode(reset = true) {
  const active = reset ? 0 : Number($('#clue-tabs [aria-selected="true"]')?.dataset.clue ?? 0);
  episode = dossierCopy(practice ?? dailyEpisodeOn(day), language);
  bands = ranges();
  if (reset) {
    selected = null;
    inspected = entryForView() ? episode.series.length - 1 : cut();
  }
  $('#game-title').textContent = episode.caseTitle;
  $('#day').textContent = practice ? strings.archiveDossier : strings.dailyDossier;
  $('#case-meta').textContent = `${episode.company} · ${dated(episode.cutoff)}`;
  $('#ticker-name').textContent = `${strings.chart} · ${basisPoints() ? strings.yield : episode.sector.startsWith('Devises') ? strings.exchangeRate : strings.price}`;
  $('#quote-value').textContent = amount(base());
  $('#quote-meta').textContent = `${dated(episode.cutoff)} · ${measure(episode.lastMove)} ${strings.sessionChange}`;
  $('#cutoff').textContent = `${strings.sourcesAt} ${dated(episode.cutoff)}`;
  renderClues(active);
  choices.replaceChildren(...bands.map((band, index) => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'chart-choice';
    choice.dataset.band = index;
    choice.setAttribute('aria-label', `${band.title} · ${band.label}`);
    return choice;
  }));
  render();
}

function tick() {
  const current = paris.format(new Date());
  if (current === day) return;
  const initial = day === undefined;
  day = current;
  inDossier = Boolean(practice || (dailyRequested && dailyEpisodeOn(day)));
  $('#home').hidden = inDossier;
  $('#dossier').hidden = !inDossier;
  const tomorrow = new Date(Date.parse(day) + 86_400_000).toISOString().slice(0, 10);
  $('[data-text="nextDay"]').hidden = !dailyEpisodeOn(tomorrow);
  if (inDossier) {
    if (initial || !practice) showEpisode();
  } else {
    renderHome(true);
  }
}

function renderPoint() {
  const point = episode.series[inspected];
  const previous = episode.series[inspected - 1];
  $('#point-detail').textContent = `${dated(point.date)} · ${amount(point.value)}${previous
    ? ' · ' + measure(moveBetween(point.value, previous.value)) + ' ' + strings.sessionChange : ''}`;
}

function renderSelection(entry) {
  const choice = entry?.guess ?? selected;
  $('#submit').disabled = Boolean(entry) || selected === null;
  $('#submit').hidden = Boolean(entry);
  $('#retry').hidden = !entry || !practice;
  choices.hidden = Boolean(entry);
  [...choices.children].forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
  const hint = basisPoints() ? strings.basisHint : '';
  $('#selection').textContent = choice === null
    ? [strings.choose, hint].filter(Boolean).join(' ')
    : `${entry ? strings.played : strings.chosen} · ${bands[choice].title.toLowerCase()} (${bands[choice].label})`;
}

function render() {
  const entry = entryForView();
  renderScore();
  $('#result').hidden = !entry;
  $('#legend-future').textContent = entry ? strings.revealed : strings.forecast;
  renderSelection(entry);
  renderPoint();
  const rows = episode.series.slice(0, entry ? undefined : cut() + 1);
  $('#observations').replaceChildren(...rows.map((row) => {
    const tr = document.createElement('tr');
    [dated(row.date), amount(row.value), measure(moveBetween(row.value, base()))].forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.append(td);
    });
    return tr;
  }));
  if (entry) {
    const distance = Math.abs(entry.guess - winningBand());
    $('#verdict').textContent = `${strings.verdicts[distance]} · +${scores[distance]} pts${practice ? strings.practice : ''}`;
    $('#result-title').textContent = `${measure(episode.after.at(-1))} ${strings.after}`;
    $('#result-detail').textContent = episode.explanation;
    const end = episode.series.at(-1);
    $('#result-period').textContent = `${dated(episode.cutoff)} → ${dated(end.date)} · ${amount(base())} → ${amount(end.value)}`;
    const sources = $('#result-sources');
    sources.replaceChildren(sourceLink(episode.source.name, episode.source.url));
    if (episode.afterSource) sources.append(sourceLink(episode.afterSource.name, episode.afterSource.url));
  }
  draw();
}

function gridTicks(low, high) {
  const rawStep = (high - low) / 5;
  const order = 10 ** Math.floor(Math.log10(rawStep));
  const step = [1, 2, 2.5, 5, 10].map((factor) => factor * order).find((candidate) => candidate >= rawStep);
  const ticks = [];
  for (let value = Math.ceil(low / step) * step; value <= high; value += step) ticks.push(value);
  return ticks;
}

function draw() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!episode || !width || !height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);
  const css = getComputedStyle(document.documentElement);
  const color = (token) => css.getPropertyValue(token).trim();
  const entry = entryForView();
  const visible = entry ? [...episode.before, ...episode.after] : episode.before;
  const outer = bands[4].low;
  const padding = outer * .45;
  const low = Math.min(-outer, ...visible) - padding;
  const high = Math.max(outer, ...visible) + padding;
  const ticks = gridTicks(valueAt(low), valueAt(high));
  const last = episode.series.length - 1;
  const top = 14;
  const bottom = height - 31;
  ctx.font = '12px system-ui';
  const left = Math.ceil(Math.max(...ticks.map((tick) => ctx.measureText(amount(tick)).width))) + 9;
  const right = width - 9;
  const x = (index) => left + index * (right - left) / last;
  const y = (move) => top + (high - move) * (bottom - top) / (high - low);
  geometry = { left, right, last, visible: visible.length };

  const guess = entry?.guess ?? selected;
  const zone = right - x(cut());
  const fills = ['--zone-down', '--zone-down-light', '--zone-flat', '--zone-up-light', '--zone-up'].map(color);
  bands.forEach((band, index) => {
    const start = y(Math.min(band.high, high));
    const stop = y(Math.max(band.low, low));
    ctx.fillStyle = index === guess ? color('--zone-selection') : fills[index];
    ctx.fillRect(x(cut()), start, zone, stop - start);
    const control = choices.children[index];
    control.style.left = `${x(cut())}px`;
    control.style.top = `${start}px`;
    control.style.width = `${zone}px`;
    control.style.height = `${stop - start}px`;
    if (!entry && stop - start >= 14) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = color('--ink');
      ctx.fillText(band.short, x(cut()) + zone / 2, (start + stop) / 2, zone - 6);
    }
  });

  function line(x1, y1, x2, y2, stroke) {
    ctx.strokeStyle = stroke;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ticks.forEach((value) => {
    const move = basisPoints() ? (value - base()) * 100 : 100 * (value / base() - 1);
    line(left, y(move), x(cut()), y(move), color('--line'));
    ctx.fillStyle = color('--muted');
    ctx.fillText(amount(value), left - 6, y(move));
  });
  ctx.setLineDash([4, 4]);
  line(x(cut()), top, x(cut()), bottom, color('--plot-guides'));
  ctx.setLineDash([]);

  function series(values, offset, stroke) {
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = stroke;
    ctx.beginPath();
    values.forEach((value, index) => {
      if (index) ctx.lineTo(x(offset + index), y(value));
      else ctx.moveTo(x(offset + index), y(value));
    });
    ctx.stroke();
    ctx.lineWidth = 1;
  }
  function dot(index, value, fill, size) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x(index), y(value), size, 0, Math.PI * 2);
    ctx.fill();
  }
  series(episode.before, 0, color('--accent'));
  dot(cut(), 0, color('--accent'), 3.5);
  if (entry) {
    const end = episode.after.at(-1);
    const resultColor = color(end < 0 ? '--negative' : '--positive');
    series([0, ...episode.after], cut(), resultColor);
    dot(last, end, resultColor, 4);
  }
  if (inspected !== cut() && inspected < visible.length) {
    ctx.setLineDash([3, 3]);
    line(x(inspected), top, x(inspected), bottom, color('--plot-guides'));
    ctx.setLineDash([]);
    dot(inspected, visible[inspected], color('--accent'), 4);
  }
  const dates = x(cut()) - x(0) >= 48 ? [0, cut(), last] : [cut(), last];
  for (let index = 1; index < last; index++) {
    if (dates.every((other) => Math.abs(x(index) - x(other)) >= (width < 410 ? 58 : 66))) dates.push(index);
  }
  ctx.fillStyle = color('--muted');
  dates.forEach((index) => {
    const label = chartDate.format(new Date(episode.series[index].date));
    ctx.textAlign = index === 0 ? 'left' : index === last ? 'right' : 'center';
    ctx.fillText(label, x(index), height - 12);
  });
  canvas.setAttribute('aria-label', entry
    ? strings.chartWithResult(episode.company, measure(episode.after.at(-1)))
    : strings.chartBefore(episode.company, dated(episode.cutoff)));
}

function inspect(event) {
  if (!geometry) return;
  const { left, right, last, visible } = geometry;
  const pointer = event.clientX - canvas.getBoundingClientRect().left;
  const index = Math.max(0, Math.min(visible - 1, Math.round((pointer - left) * last / (right - left))));
  if (index === inspected) return;
  inspected = index;
  renderPoint();
  draw();
}

$('#language').addEventListener('change', (event) => {
  applyLanguage(event.target.value);
  try { localStorage.setItem(languageStorage, language); } catch { /* The URL retains the preference. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  if (inDossier) showEpisode(false);
  else renderHome(true);
});
$('#clue-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-clue]');
  if (tab) activateClue(Number(tab.dataset.clue));
});
$('#clue-tabs').addEventListener('keydown', (event) => {
  const tab = event.target.closest('[data-clue]');
  if (!tab) return;
  const index = Number(tab.dataset.clue);
  const count = event.currentTarget.children.length;
  const destination = {
    ArrowLeft: (index + count - 1) % count,
    ArrowRight: (index + 1) % count,
    Home: 0,
    End: count - 1,
  }[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  activateClue(destination, true);
});
choices.addEventListener('click', (event) => {
  const button = event.target.closest('[data-band]');
  if (!button || entryForView()) return;
  selected = Number(button.dataset.band);
  renderSelection(null);
  draw();
});
$('#submit').addEventListener('click', () => {
  tick();
  if (!inDossier || selected === null || entryForView()) return;
  const entry = { episode: episode.id, guess: selected, points: scores[Math.abs(selected - winningBand())] };
  if (practice) practiceEntry = entry;
  else {
    played[day] = entry;
    try { localStorage.setItem(storage, JSON.stringify(played)); }
    catch { /* The current session can still show the result. */ }
  }
  inspected = episode.series.length - 1;
  render();
});
$('#retry').addEventListener('click', () => {
  practiceEntry = null;
  selected = null;
  inspected = cut();
  render();
  choices.firstElementChild?.focus();
});
canvas.addEventListener('pointermove', inspect);
canvas.addEventListener('pointerdown', inspect);
window.addEventListener('storage', (event) => {
  if (event.key !== storage) return;
  played = load();
  if (inDossier) {
    if (!practice && !entryForView()) inspected = Math.min(inspected, cut());
    render();
  } else renderHome();
});
document.addEventListener('visibilitychange', tick);
new ResizeObserver(draw).observe(canvas);
setInterval(tick, 15_000);
applyLanguage(preferredLanguage());
tick();
if (!inDossier && location.hash === '#archives') requestAnimationFrame(() => $('#archives').scrollIntoView());
