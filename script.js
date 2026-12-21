"use strict";

const sky = document.querySelector("[data-sky]");
const skyButton = document.querySelector("[data-toggle-sky]");
const sceneCaption = document.querySelector("[data-scene-caption]");

skyButton?.addEventListener("click", () => {
  const isNight = sky.classList.toggle("is-night");
  skyButton.setAttribute("aria-pressed", String(isNight));
  skyButton.innerHTML = isNight
    ? 'Переключить на день <span aria-hidden="true">☀</span>'
    : 'Переключить на ночь <span aria-hidden="true">☾</span>';
  sky.setAttribute("aria-label", isNight ? "Ночное небо с луной и звёздами" : "Дневное небо с солнцем и облаком");
  sceneCaption.textContent = isNight ? "Сейчас: ночное небо" : "Сейчас: дневное небо";
});

const pager = document.querySelector("[data-pager]");
const pageCount = document.querySelector("[data-page-count]");
const pageCaption = document.querySelector("[data-page-caption]");
const trackFill = document.querySelector("[data-track-fill]");
const pageButtons = [...document.querySelectorAll("[data-page-dir]")];
const pageCaptions = [
  "Позиция 1 из 5 · начало",
  "Позиция 2 из 5 · движение вперёд",
  "Позиция 3 из 5 · середина",
  "Позиция 4 из 5 · почти финиш",
  "Позиция 5 из 5 · конец"
];
let page = 0;
pageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    page = Math.min(4, Math.max(0, page + Number(button.dataset.pageDir)));
    pageCount.value = `${page + 1} / 5`;
    pageCaption.textContent = pageCaptions[page];
    trackFill.style.width = `${(page + 1) * 20}%`;
    pageButtons.forEach((arrow) => {
      const edge = (arrow.dataset.pageDir === "-1" && page === 0) || (arrow.dataset.pageDir === "1" && page === 4);
      arrow.disabled = edge;
      arrow.classList.toggle("is-edge", edge);
    });
    pager.setAttribute("aria-label", `Позиция ${page + 1} из 5`);
  });
});

const cradle = document.querySelector("[data-cradle]");
const cradleStart = document.querySelector("[data-cradle-start]");
const cradlePause = document.querySelector("[data-cradle-pause]");
const cradleReset = document.querySelector("[data-cradle-reset]");
const cradleStatus = document.querySelector("[data-cradle-status]");
let cradleTimer;
let cradleEndsAt = 0;
let cradleRemaining = 0;

function resetCradle() {
  window.clearTimeout(cradleTimer);
  cradleRemaining = 0;
  cradleEndsAt = 0;
  cradle.classList.remove("is-running", "is-paused");
  void cradle.offsetWidth;
  cradleStart.textContent = "Начать";
  cradlePause.textContent = "Пауза";
  cradlePause.disabled = true;
  cradleStatus.value = "Остановка";
}

function runCradle() {
  resetCradle();
  cradle.classList.add("is-running");
  cradleStart.textContent = "Повторить";
  cradlePause.disabled = false;
  cradleStatus.value = "В движении · 44° → 30° → 17° → 6°";
  cradleRemaining = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 800 : 6600;
  cradleEndsAt = Date.now() + cradleRemaining;
  cradleTimer = window.setTimeout(resetCradle, cradleRemaining);
}

cradle?.addEventListener("click", runCradle);
cradleStart?.addEventListener("click", runCradle);
cradlePause?.addEventListener("click", () => {
  const paused = cradle.classList.toggle("is-paused");
  cradlePause.textContent = paused ? "Продолжить" : "Пауза";
  cradleStatus.value = paused ? "Приостановлено" : "Движение возобновлено";
  if (paused) {
    cradleRemaining = Math.max(0, cradleEndsAt - Date.now());
    window.clearTimeout(cradleTimer);
  } else {
    cradleEndsAt = Date.now() + cradleRemaining;
    cradleTimer = window.setTimeout(resetCradle, cradleRemaining);
  }
});
cradleReset?.addEventListener("click", resetCradle);

const rooster = document.querySelector("[data-rooster]");
const roosterStage = document.querySelector("[data-rooster-stage]");
const roosterButton = document.querySelector("[data-toggle-rooster]");
roosterButton?.addEventListener("click", () => {
  const dancing = rooster.classList.toggle("is-dancing");
  roosterStage.classList.toggle("is-dancing", dancing);
  roosterButton.setAttribute("aria-pressed", String(dancing));
  roosterButton.innerHTML = dancing
    ? 'Остановить танец <span aria-hidden="true">↻</span>'
    : 'Начать танец <span aria-hidden="true">↗</span>';
});

