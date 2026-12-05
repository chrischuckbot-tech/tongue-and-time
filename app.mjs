import { eras, pairs } from "./corpus.mjs";
import { waveforms } from "./waveforms.mjs";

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

let { pair, era } = readSelection();
let playback;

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

const indexLinks = pairs.map((entry) => {
  const title = entry.words.join(" / ");
  pairSelect.add(new Option(title, entry.id));

  const link = document.createElement("a");
  link.className = "index-link";
  link.href = `?pair=${entry.id}#timeline`;

  const copy = document.createElement("span");
  const name = document.createElement("strong");
  name.textContent = title;
  const summary = document.createElement("small");
  summary.textContent = entry.summary;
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
    document.querySelector("#timeline").focus({ preventScroll: true });
    document.querySelector("#timeline").scrollIntoView();
  });

  document.querySelector("#index-grid").append(link);
  return link;
});

const cards = pair.words.map((_, index) => {
  const card = wordTemplate.content.cloneNode(true);
  const control = card.querySelector(".word-play");
  const parts = {
    label: card.querySelector(".word-label"),
    form: card.querySelector(".word-form"),
    ipa: card.querySelector(".word-ipa"),
    meaning: card.querySelector(".word-meaning"),
    waveform: card.querySelector(".waveform"),
    playLabel: card.querySelector(".word-play .sr-only"),
    control,
  };
  control.addEventListener("click", () => {
    playClip(pair.periods[era].words[index][3], control, parts.playLabel);
  });
  wordGrid.append(card);
  return parts;
});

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

function playBoth(toggle = true) {
  const [first, second] = pair.periods[era].words;
  playClip(`${first[3]}--${second[3]}`, compare, compareLabel, toggle);
}

function readSelection() {
  const params = new URLSearchParams(window.location.search);
  const requestedEra = params.has("era") ? Number(params.get("era")) : 1;
  return {
    pair: pairs.find(({ id }) => id === params.get("pair")) ?? pairs[0],
    era: eras[requestedEra] ? requestedEra : 1,
  };
}

function saveSelection(hash = window.location.hash) {
  const url = new URL(window.location.href);
  url.searchParams.set("pair", pair.id);
  url.searchParams.set("era", String(era));
  url.hash = hash;
  window.history.replaceState(null, "", url);
}

function render() {
  stopClip();
  audioStatus.textContent = "";
  const { date, name } = eras[era];
  const period = pair.periods[era];
  const sameSound = period.words[0][1] === period.words[1][1];
  range.value = String(era);
  range.setAttribute("aria-valuetext", `${date}, ${name}`);
  range.style.setProperty("--progress", `${100 * era / (eras.length - 1)}%`);
  pairSelect.value = pair.id;

  eraButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === era));
  });
  indexLinks.forEach((link, index) => {
    if (pairs[index] === pair) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });

  document.querySelector("#selected-date").textContent = date;
  document.querySelector("#selected-era").textContent = name;
  document.querySelector("#note-heading").textContent = period.title;
  document.querySelector("#note-copy").textContent = period.note;

  period.words.forEach(([form, ipa, meaning, clip], index) => {
    const card = cards[index];
    card.label.textContent = pair.words[index];
    card.form.textContent = form;
    card.ipa.textContent = `/${ipa}/`;
    card.meaning.textContent = meaning;
    card.playLabel.textContent = `Play ${pair.words[index]} in ${name}`;
    card.waveform.replaceChildren(...waveforms[clip].map((amplitude) => {
      const bar = document.createElement("i");
      bar.style.setProperty("--amplitude", `${amplitude}%`);
      return bar;
    }));
  });

  return `${date}, ${name}. ${sameSound ? "The words sound the same." : "The words sound different."}`;
}

function selectEra(index, announce = false) {
  if (index === era) return;
  era = index;
  const description = render();
  if (announce) {
    editionStatus.textContent = description;
    if (playOnChange.checked) playBoth(false);
  }
  saveSelection();
}

function selectPair(entry, hash) {
  pair = entry;
  const description = render();
  editionStatus.textContent = description;
  saveSelection(hash);
}

range.addEventListener("input", () => selectEra(range.valueAsNumber));
range.addEventListener("change", () => {
  if (playOnChange.checked) playBoth(false);
});
pairSelect.addEventListener("change", () => {
  selectPair(pairs.find(({ id }) => id === pairSelect.value));
});
compare.addEventListener("click", () => playBoth());
window.addEventListener("popstate", () => {
  const selection = readSelection();
  if (selection.pair === pair && selection.era === era) return;
  ({ pair, era } = selection);
  render();
});

render();
