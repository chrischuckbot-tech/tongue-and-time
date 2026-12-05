import { eras, pairs } from "./corpus.mjs";
import { catalog } from "./catalog.mjs";
import { waveforms } from "./waveforms.mjs";

const timeline = document.querySelector("#timeline");
const range = document.querySelector("#era-range");
const pairSelect = document.querySelector("#pair-select");
const eraList = document.querySelector("#era-list");
const compare = document.querySelector("#compare");
const compareLabel = document.querySelector("#compare-label");
const playOnChange = document.querySelector("#play-on-change");
const wordGrid = document.querySelector("#word-grid");
const wordTemplate = document.querySelector("#word-card");
const editionStatus = document.querySelector("#edition-status");
const audioStatus = document.querySelector("#audio-status");
const timelineControls = document.querySelector("#timeline-controls");
const timelineHeading = document.querySelector("#timeline-heading");
const timelineHint = document.querySelector("#timeline-hint");
const modernCard = document.querySelector("#modern-card");
const dictionaryLinks = document.querySelector("#dictionary-links");
const indexSearch = document.querySelector("#index-search");
const timelineFilter = document.querySelector("#timeline-filter");
const indexGrid = document.querySelector("#index-grid");
const resultCount = document.querySelector("#result-count");
const pagination = document.querySelector("#index-pagination");
const previousPage = document.querySelector("#index-prev");
const nextPage = document.querySelector("#index-next");

const today = eras.length - 1;
const defaultEra = 1;
const pageSize = 18;
const wordTitle = (entry) => entry.words.join(" / ");
const normalize = (word) => word.toLowerCase().replace(/[‘’']/g, "");

const entries = [
  ...pairs,
  ...catalog.map(([words, ipa]) => {
    const id = words.map(normalize).join("-");
    return { id, words, ipa, clip: `modern/${id}` };
  }),
].sort((a, b) => wordTitle(a).localeCompare(wordTitle(b), "en"));
const entryById = new Map(entries.map((entry) => [entry.id, entry]));
const wordCount = new Set(entries.flatMap(({ words }) => words.map(normalize))).size;

let { pair, era } = readSelection();
let indexPage = 0;
let playback;

document.querySelector("#index-description").textContent =
  `${wordCount} words in ${entries.length} homophone sets, with ${pairs.length} historical timelines.`;

pairs.forEach((entry) => pairSelect.add(new Option(wordTitle(entry), entry.id)));

const eraButtons = eras.map(({ date, name }, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "era-button";
  const dateLabel = document.createElement("span");
  dateLabel.className = "date";
  dateLabel.textContent = date;
  const eraLabel = document.createElement("span");
  eraLabel.className = "era-name";
  eraLabel.textContent = name;
  button.append(dateLabel, eraLabel);
  button.addEventListener("click", () => selectEra(index, true));
  eraList.append(button);
  return button;
});

const cards = pairs[0].words.map((_, index) => {
  const card = wordTemplate.content.cloneNode(true);
  const control = card.querySelector(".word-play");
  const parts = {
    label: card.querySelector(".word-label"),
    form: card.querySelector(".word-form"),
    ipa: card.querySelector(".word-ipa"),
    meaning: card.querySelector(".word-meaning"),
    waveform: card.querySelector(".waveform"),
    playLabel: card.querySelector(".word-play .sr-only"),
  };
  control.addEventListener("click", () => {
    playClip(pair.periods[era].words[index][3], control, parts.playLabel);
  });
  wordGrid.append(card);
  return parts;
});

function earliestEra(entry) {
  return entry.periods?.findIndex(Boolean) ?? today;
}

function availableEra(entry, desired) {
  return Math.max(earliestEra(entry), eras[desired] ? desired : defaultEra);
}

function readSelection() {
  const params = new URLSearchParams(window.location.search);
  const entry = entryById.get(params.get("pair")) ?? pairs[0];
  const requestedEra = Number(params.get("era") || defaultEra);
  return { pair: entry, era: availableEra(entry, requestedEra) };
}

function saveSelection(hash = window.location.hash) {
  const url = new URL(window.location.href);
  url.searchParams.set("pair", pair.id);
  url.searchParams.set("era", String(era));
  url.hash = hash;
  window.history.replaceState(null, "", url);
}

function stopClip() {
  if (!playback) return;
  const { audio, button, label, initialLabel } = playback;
  playback = undefined;
  audio.pause();
  button.classList.remove("is-playing");
  label.textContent = initialLabel;
}

function playClip(name, button, label, toggle = true) {
  const shouldStop = toggle && playback?.button === button;
  stopClip();
  audioStatus.textContent = "";
  if (shouldStop) return;

  const audio = new Audio(new URL(`./assets/audio/${name}.mp3`, import.meta.url));
  const current = { audio, button, label, initialLabel: label.textContent };
  playback = current;
  button.classList.add("is-playing");
  label.textContent = "Stop audio";

  const onError = () => {
    if (playback !== current) return;
    stopClip();
    audioStatus.textContent = "Audio could not play. Try the button again.";
  };

  audio.addEventListener("ended", () => {
    if (playback === current) stopClip();
  }, { once: true });
  audio.addEventListener("error", onError, { once: true });
  audio.play().catch(onError);
}

function playSelection(toggle = true) {
  const clip = pair.periods
    ? pair.periods[era].words.map((word) => word[3]).join("--")
    : pair.clip;
  playClip(clip, compare, compareLabel, toggle);
}

function fillWaveform(waveform, clip) {
  waveform.replaceChildren(...waveforms[clip].map((amplitude) => {
    const bar = document.createElement("i");
    bar.style.setProperty("--amplitude", `${amplitude}%`);
    return bar;
  }));
}

function renderTimeline() {
  const { date, name } = eras[era];
  const { words, title, note } = pair.periods[era];
  const start = earliestEra(pair);
  range.min = String(start);
  range.value = String(era);
  range.setAttribute("aria-valuetext", `${date}, ${name}`);
  range.style.setProperty("--progress", `${100 * (era - start) / (today - start)}%`);
  timelineControls.style.setProperty("--era-inset", `${100 * start / eras.length}%`);

  eraButtons.forEach((button, index) => {
    button.disabled = !pair.periods[index];
    button.title = button.disabled ? "No reconstruction for this era" : "";
    button.setAttribute("aria-pressed", String(index === era));
  });

  words.forEach(([form, ipa, meaning, clip], index) => {
    const card = cards[index];
    card.label.textContent = pair.words[index];
    card.form.textContent = form;
    card.ipa.textContent = `/${ipa}/`;
    card.meaning.textContent = meaning;
    card.playLabel.textContent = `Play ${pair.words[index]} in ${name}`;
    fillWaveform(card.waveform, clip);
  });

  document.querySelector("#selected-date").textContent = date;
  document.querySelector("#selected-era").textContent = name;
  document.querySelector("#note-heading").textContent = title;
  document.querySelector("#note-copy").textContent = note;
  const sameSound = words[0][1] === words[1][1];
  return `${wordTitle(pair)}. ${date}, ${name}. ${sameSound ? "The words sound the same." : "The words sound different."}`;
}

function dictionaryLink(word) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = `https://www.merriam-webster.com/dictionary/${encodeURIComponent(word)}`;
  link.textContent = `Define ${word} ↗`;
  item.append(link);
  return item;
}

function renderModern() {
  document.querySelector("#selected-date").textContent = "Today";
  document.querySelector("#selected-era").textContent = "American English";
  document.querySelector("#modern-words").textContent = wordTitle(pair);
  document.querySelector("#modern-ipa").textContent = `/${pair.ipa}/`;
  document.querySelector("#note-heading").textContent = "Different spellings, shared sound";
  document.querySelector("#note-copy").textContent =
    "These words share this pronunciation in American English. Other accents and meanings can have different pronunciations.";
  fillWaveform(document.querySelector("#modern-waveform"), pair.clip);
  dictionaryLinks.replaceChildren(...pair.words.map(dictionaryLink));
  return `${wordTitle(pair)}. Present-day pronunciation in American English.`;
}

function indicateSelection() {
  indexGrid.querySelectorAll(".index-link").forEach((link) => {
    if (link.dataset.pair === pair.id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

function render() {
  stopClip();
  audioStatus.textContent = "";
  const historical = Boolean(pair.periods);
  timelineControls.hidden = !historical;
  playOnChange.closest("label").hidden = !historical;
  wordGrid.hidden = !historical;
  modernCard.hidden = historical;
  dictionaryLinks.hidden = historical;
  pairSelect.value = historical ? pair.id : "";
  timelineHeading.textContent = historical ? "Pronunciation timeline" : "Pronunciation";
  timelineHint.textContent = historical
    ? "Drag the handle or choose an era, then play its pronunciations."
    : "Hear the sound these words share. Explore more in the word index.";
  compareLabel.textContent = historical ? "Play both" : "Play sound";
  indicateSelection();
  return historical ? renderTimeline() : renderModern();
}

function selectEra(index, announce = false) {
  if (index === era) return;
  era = index;
  const description = render();
  if (announce) {
    editionStatus.textContent = description;
    if (playOnChange.checked) playSelection(false);
  }
  saveSelection();
}

function selectPair(entry, hash) {
  era = availableEra(entry, pair.periods ? era : defaultEra);
  pair = entry;
  editionStatus.textContent = render();
  saveSelection(hash);
}

function indexLink(entry) {
  const link = document.createElement("a");
  link.className = "index-link";
  link.dataset.pair = entry.id;
  link.href = `?pair=${entry.id}#timeline`;

  const copy = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = wordTitle(entry);
  const summary = document.createElement("small");
  summary.textContent = entry.periods ? `Timeline · ${entry.summary}` : `/${entry.ipa}/ · Present-day audio`;
  copy.append(name, summary);

  const arrow = document.createElement("span");
  arrow.className = "index-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  link.append(copy, arrow);

  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectPair(entry, "#timeline");
    timeline.focus({ preventScroll: true });
    timeline.scrollIntoView();
  });

  return link;
}

function renderIndex() {
  const query = normalize(indexSearch.value.trim()).split(/[\s/,]+/).filter(Boolean);
  const matches = entries.filter((entry) => {
    if (timelineFilter.checked && !entry.periods) return false;
    return query.every((token) => entry.words.some((word) => normalize(word).includes(token)));
  });

  const first = indexPage * pageSize;
  const last = Math.min(first + pageSize, matches.length);
  indexGrid.replaceChildren(...matches.slice(first, last).map(indexLink));
  indicateSelection();
  resultCount.textContent = matches.length
    ? `${first + 1}–${last} of ${matches.length} ${matches.length === 1 ? "set" : "sets"}`
    : "No matching words.";
  pagination.hidden = matches.length <= pageSize;
  previousPage.disabled = first === 0;
  nextPage.disabled = last === matches.length;
}

function resetResults() {
  indexPage = 0;
  renderIndex();
}

function switchPage(delta) {
  indexPage += delta;
  renderIndex();
  indexGrid.querySelector("a").focus({ preventScroll: true });
  document.querySelector("#word-index").scrollIntoView();
}

range.addEventListener("input", () => selectEra(range.valueAsNumber));
range.addEventListener("change", () => {
  if (playOnChange.checked) playSelection(false);
});
pairSelect.addEventListener("change", () => selectPair(entryById.get(pairSelect.value)));
compare.addEventListener("click", () => playSelection());
indexSearch.addEventListener("input", resetResults);
timelineFilter.addEventListener("change", resetResults);
previousPage.addEventListener("click", () => switchPage(-1));
nextPage.addEventListener("click", () => switchPage(1));
window.addEventListener("popstate", () => {
  const selection = readSelection();
  if (selection.pair === pair && selection.era === era) return;
  ({ pair, era } = selection);
  render();
});

renderIndex();
render();
