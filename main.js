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
  document.querySelectorAll(".demo-link").forEach((link) => {
    const dir = "demos/" + link.dataset.slug + "/";
    link.href = dir + "index.html?lang=" + lang;
    const image = link.querySelector("img");
    if (!image) return;
    const file = dir + (en ? "cover" : "capa") + ".webp";
    if (image.getAttribute("src") !== file) image.src = file;
  });
  cv.href = en ? "Allison_Freitas_Software_Engineer_CV.pdf" : ptFile;
}
let lang = navigator.language.startsWith("pt") ? "pt" : "en";
try {
  lang = localStorage.getItem("lang") || lang;
} catch {}
const requested = new URLSearchParams(location.search).get("lang");
if (["pt", "en"].includes(requested)) lang = requested;
language(lang);
for (const button of buttons)
  button.onclick = () => {
    language(button.lang);
    if (requested) {
      const url = new URL(location.href);
      url.searchParams.set("lang", button.lang);
      try {
        history.replaceState(null, "", url);
      } catch {}
    }
    try {
      localStorage.setItem("lang", button.lang);
    } catch {}
  };
import("./sculpture.js")
  .then(({ animate }) =>
    animate(document.querySelector(".art"), document.querySelector("#pause")),
  )
  .catch(() => (document.querySelector("#pause").hidden = true));

const dialog = document.querySelector("dialog");
const screenImage = dialog.querySelector("img");
const project = dialog.querySelector("#project");
const extra = dialog.querySelector("#extra");
document.querySelectorAll(".preview").forEach((button) => {
  button.addEventListener("click", () => {
    const info = button.dataset;
    const anchor = button.parentElement.querySelector("h3 a");
    screenImage.src = button.querySelector("img").src;
    screenImage.className = info.project === "Game Boy" ? "pixel" : "";
    dialog.querySelector("#caption").textContent =
      document.documentElement.lang === "en" ? info.enCaption : info.pt;
    project.href = anchor.href;
    project.textContent =
      anchor.hostname === "github.com" ? "GitHub" : info.project;
    extra.hidden = !info.extra;
    if (info.extra) {
      extra.href = info.extra;
      extra.textContent = info.label;
    }
    dialog.showModal();
  });
});
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (
    event.clientX < r.left ||
    event.clientX > r.right ||
    event.clientY < r.top ||
    event.clientY > r.bottom
  )
    dialog.close();
});
const viewer = screenImage.parentElement;
screenImage.addEventListener("click", () => {
  const width = Math.max(screenImage.naturalWidth, viewer.clientWidth * 1.65);
  viewer.style.setProperty("--full-size", width + "px");
  viewer.classList.toggle("expanded");
});
dialog.addEventListener("close", () => viewer.classList.remove("expanded"));

const menu = document.getElementById("menu");
const toggle = document.getElementById("toggle-menu");
function showMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}
toggle.onclick = () => {
  const open = !menu.classList.contains("open");
  showMenu(open);
  if (open) menu.querySelector("a").focus({ preventScroll: true });
};
document.addEventListener("click", (event) => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", (event) => {
  if (!menu.contains(event.target) && !toggle.contains(event.target))
    showMenu(false);
});
