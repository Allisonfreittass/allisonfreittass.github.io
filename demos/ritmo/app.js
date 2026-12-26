let goal = 20;
const runs = [
  { km: 5.2, sec: 1690, days: 1 },
  { km: 6.4, sec: 2160, days: 3 },
  { km: 4, sec: 1380, days: 5 },
];
const pad = (n) => String(n).padStart(2, "0");
const distance = (km, places = 1) =>
  km.toLocaleString(t("pt-BR", "en-US"), {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  });
const duration = (sec) =>
  [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60]
    .map(pad)
    .join(":");
function render() {
  const km = runs.reduce((sum, r) => sum + r.km, 0);
  const sec = runs.reduce((sum, r) => sum + r.sec, 0);
  const pace = Math.round(sec / km);
  const ratio = Math.round((km / goal) * 100);
  $("#progress").setAttribute(
    "stroke-dasharray",
    Math.min(ratio, 100) + " 100",
  );
  $("#progressText").textContent = ratio + "% " + t("da meta", "of goal");
  $("#distance").textContent = distance(km);
  $("#target").textContent = t("de ", "of ") + goal + " km";
  $("#count").textContent = runs.length;
  $("#time").textContent =
    Math.floor(sec / 3600) + "h" + pad(Math.floor(sec / 60) % 60);
  $("#pace").textContent = Math.floor(pace / 60) + "′" + pad(pace % 60) + "″";
  $("#history ul").replaceChildren();
  for (const run of runs) {
    const row = document.createElement("li");
    const date = new Date();
    date.setDate(date.getDate() - run.days);
    const label = run.days
      ? date.toLocaleDateString(t("pt-BR", "en-US"), {
          day: "numeric",
          month: "short",
        })
      : t("Hoje", "Today");
    row.innerHTML = `<span>${label}</span><strong>${distance(run.km, 2)} km</strong><span>${duration(run.sec)}</span>`;
    $("#history ul").append(row);
  }
}
function switchTo(id) {
  $$(".phone section").forEach((el) => (el.hidden = el.id !== id));
  $$(".tabs button").forEach((btn) =>
    btn.setAttribute("aria-pressed", btn.dataset.view === id),
  );
  $(".tabs").hidden = id === "active" || id === "result";
  if (id !== "active") runnerFilm.hold(false);
  $("#status").textContent =
    id === "active"
      ? t("Simulação", "Simulation")
      : t("Últimos 7 dias", "Last 7 days");
  if (id === "goal") {
    $("#range").value = goal;
    $("#range").oninput();
  }
}
$$(".tabs button").forEach(
  (btn) => (btn.onclick = () => switchTo(btn.dataset.view)),
);
$("#range").oninput = () =>
  ($("output").textContent = $("#range").value + " km");
$("form").onsubmit = (event) => {
  event.preventDefault();
  goal = Number($("#range").value);
  render();
  switchTo("home");
};
const paceSeconds = 330; // 5 min 30 s per km, simulated at 30x speed
const speed = 30;
let targetKm = 5,
  elapsed = 0,
  startedAt = 0,
  interval = null;
function setDistance(button) {
  targetKm = Number(button.dataset.km);
  $$("[data-km]").forEach((b) => b.setAttribute("aria-pressed", b === button));
  const duration = (targetKm * paceSeconds) / speed;
  $("#run span").textContent =
    t("Simular corrida", "Simulate run") + " · " + duration + " s";
}
$$("[data-km]").forEach((btn) => (btn.onclick = () => setDistance(btn)));
setDistance($("[data-km][aria-pressed=true]"));

function stopClock() {
  clearInterval(interval);
  interval = null;
}
function currentSeconds() {
  const extra =
    interval === null ? 0 : ((performance.now() - startedAt) * speed) / 1000;
  return Math.min(elapsed + extra, targetKm * paceSeconds);
}
function tick() {
  const seconds = currentSeconds();
  const km = seconds / paceSeconds;
  $("#km").textContent = distance(km, 2);
  $("#clock").textContent = duration(Math.floor(seconds));
  $("#active progress").value = km;
  if (seconds >= targetKm * paceSeconds) finishRun(seconds);
}
function playback(play) {
  if (play) {
    startedAt = performance.now();
    interval = setInterval(tick, 100);
  } else {
    elapsed = currentSeconds();
    stopClock();
  }
  runnerFilm.hold(!play);
  $("#pause").textContent = play
    ? t("Pausar", "Pause")
    : t("Retomar", "Resume");
  $("#live-title").textContent = play
    ? t("Correndo", "Running")
    : t("Pausa", "Paused");
  tick();
}
function finishRun(seconds) {
  stopClock();
  const sec = Math.round(seconds);
  if (sec < 2) {
    switchTo("home");
    return;
  }
  const km = sec / paceSeconds;
  runs.unshift({ km, sec, days: 0 });
  render();
  const left = Math.max(0, goal - runs.reduce((acc, r) => acc + r.km, 0));
  $("#outcome").textContent =
    km >= targetKm
      ? t("Distância atingida!", "Target reached!")
      : t("Corrida registrada", "Run saved");
  $("#completed").textContent = distance(km, 2) + " km";
  $("#summary").textContent =
    duration(sec) +
    " · " +
    (left < 0.005
      ? t("Meta semanal atingida!", "Weekly goal reached!")
      : t(
          "Faltam " + distance(left, 2) + " km na semana.",
          distance(left, 2) + " km left this week.",
        ));
  switchTo("result");
  $("#outcome").focus({ preventScroll: true });
}
$("#run").onclick = () => {
  elapsed = 0;
  $("#active progress").max = targetKm;
  $("#race-goal").textContent = t("de ", "of ") + targetKm + " km";
  switchTo("active");
  playback(true);
  $("#pause").focus({ preventScroll: true });
};
$("#pause").onclick = () => playback(interval === null);
$("#finish").onclick = () => finishRun(currentSeconds());
$("#back").onclick = () => {
  switchTo("home");
  $("#run").focus({ preventScroll: true });
};
document.addEventListener("visibilitychange", () => {
  if (document.hidden && interval !== null) playback(false);
});
render();
