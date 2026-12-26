// One muted loop per page. A manual pause takes precedence over autoplay.
const runnerFilm = (() => {
  const film = document.querySelector("video");
  const button = document.querySelector(".film-control");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let manualPause = motion.matches || Boolean(navigator.connection?.saveData);
  let visible = false,
    hold = false,
    failed = false;
  film.muted = true;
  function label() {
    const play = film.paused;
    const en = document.documentElement.lang === "en";
    const title = play
      ? en
        ? "Play running video"
        : "Reproduzir vídeo da corrida"
      : en
        ? "Pause video"
        : "Pausar vídeo";
    button.dataset.state = play ? "paused" : "playing";
    button.setAttribute("aria-label", title);
    button.title = title;
    button.hidden = failed || hold;
  }
  async function sync() {
    if (failed) return;
    if (!visible || document.hidden || manualPause || hold) film.pause();
    else if (film.paused) {
      try {
        await film.play();
      } catch (e) {
        // A mobile browser may require a tap before starting a muted video.
        if (e.name === "NotAllowedError") manualPause = true;
      }
    }
    label();
  }
  button.onclick = () => {
    manualPause = !film.paused;
    visible = true;
    sync();
  };
  film.addEventListener("playing", label);
  film.addEventListener("pause", label);
  film.addEventListener("error", () => {
    failed = true;
    film.hidden = true;
    label();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(film);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pageshow", sync);
  motion.addEventListener("change", () => {
    manualPause = motion.matches;
    sync();
  });
  new MutationObserver(label).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["lang"],
  });
  label();
  return {
    hold(paused) {
      hold = paused;
      sync();
    },
  };
})();
