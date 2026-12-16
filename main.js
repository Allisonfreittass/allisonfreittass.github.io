const cv = document.querySelector("#cv"),
  ptFile = cv.getAttribute("href");
const labels = Array.from(document.querySelectorAll("[data-en]"), (el) => [
  el,
  el.textContent,
]);
const buttons = document.querySelectorAll("aside button");
function language(lang) {
  const en = lang === "en";
  document.documentElement.lang = en ? "en" : "pt-BR";
  document.title = en
    ? "Allison Freitas | Software Engineer"
    : "Allison Freitas | Engenheiro de software";
  for (const [el, pt] of labels) el.textContent = en ? el.dataset.en : pt;
  for (const button of buttons)
    button.setAttribute("aria-pressed", button.lang === lang);
  cv.href = en ? "Allison_Freitas_Software_Engineer_CV.pdf" : ptFile;
}
let lang = navigator.language.startsWith("pt") ? "pt" : "en";
try {
  lang = localStorage.getItem("lang") || lang;
} catch {}
language(lang);
for (const button of buttons)
  button.onclick = () => {
    language(button.lang);
    try {
      localStorage.setItem("lang", button.lang);
    } catch {}
  };
import("./sculpture.js")
  .then(({ animate }) =>
    animate(document.querySelector(".art"), document.querySelector("#pause")),
  )
  .catch(() => (document.querySelector("#pause").hidden = true));
document.querySelectorAll(".cover canvas").forEach((el, k) => {
  let c = el.getContext("2d"),
    w = (el.width = 900),
    h = (el.height = 660);
  let g = c.createLinearGradient(0, 0, 800, 660);
  g.addColorStop(0, ["#09091c", "#5013bb", "#e1ff77"][k]);
  g.addColorStop(1, ["#131341", "#ff8556", "#b8ee40"][k]);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
  if (!k) {
    for (let i = 0; i < 40000; i++) {
      let a = Math.random() * 6.28,
        r =
          246 +
          38 * Math.sin(5 * a + Math.random() * 2) +
          Math.random() ** 3 * 140;
      c.fillStyle = "rgba(133,166,255," + Math.random() ** 2 + ")";
      c.fillRect(450 + r * Math.cos(a), 330 + r * Math.sin(a) * 0.85, 2, 2);
    }
  }
  if (k === 1) {
    for (let x = 0; x < w; x += 10) {
      let r =
        40 +
        235 * Math.pow(Math.cos(x * 0.0068 - 0.13), 4) +
        25 * Math.sin(x * 0.023);
      let g = c.createLinearGradient(0, 330 - r, 0, 330 + r);
      g.addColorStop(0, "#ffc7c7");
      g.addColorStop(0.5, "#ff78aa40");
      g.addColorStop(1, "#ffd6c4");
      c.fillStyle = g;
      c.fillRect(x, 330 - r, 4, r * 2);
    }
  }
  if (k === 2) {
    for (let x = 0; x < w; x += 30)
      for (let y = 0; y < h; y += 30) {
        c.fillStyle =
          "rgba(25,52,6," +
          Math.max(
            0,
            0.22 +
              0.28 * Math.cos(x * 0.009 + y * 0.016) -
              0.52 * Math.cos((y - 330) * 0.01),
          ) +
          ")";
        c.fillRect(x, y, 29, 29);
      }
  }
});
