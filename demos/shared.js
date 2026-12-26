// Every demo works from a subdirectory and directly from a downloaded copy.
const lang =
  new URLSearchParams(location.search).get("lang") === "en" ? "en" : "pt";
const en = lang === "en";
const t = (pt, english) => (en ? english : pt);
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
document.documentElement.lang = t("pt-BR", "en");
if (en) {
  $$("[data-en]").forEach((el) => (el.textContent = el.dataset.en));
  $$("[data-en-label]").forEach((el) =>
    el.setAttribute("aria-label", el.dataset.enLabel),
  );
  $$("[data-en-alt]").forEach((el) => (el.alt = el.dataset.enAlt));
  $$("[data-en-placeholder]").forEach(
    (el) => (el.placeholder = el.dataset.enPlaceholder),
  );
}
const demos = [
  ["serra", t("Loja virtual", "Online store")],
  ["forma", t("Site institucional", "Business site")],
  ["ritmo", t("App de corrida", "Running app")],
];
const index = demos.findIndex(([key]) => key === document.body.id);
const next = demos[(index + 1) % demos.length][0];
const bar = document.createElement("nav");
bar.className = "demo-bar";
bar.setAttribute("aria-label", t("Demonstrações", "Demos"));
const backIcon =
  '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M9 3 2 10l7 7M2 10h16"/></svg>';
bar.innerHTML = `<a href="../../index.html?lang=${lang}#demos">${backIcon}${t("Portfólio", "Portfolio")}</a>
<span>${t("Demonstração", "Concept demo")}<i style="font-style:normal"> · ${demos[index][1]}</i></span>
<a href="../${next}/index.html?lang=${lang}">${t("Próxima demo", "Next demo")}${backIcon}</a>`;
document.body.prepend(bar);
document
  .querySelectorAll("dialog")
  .forEach((modal) => modal.setAttribute("aria-modal", "true"));
$$("dialog").forEach((modal) => {
  const close = document.createElement("button");
  close.type = "button";
  close.className = "dismiss";
  close.innerHTML = "&times;";
  close.setAttribute("aria-label", t("Fechar", "Close"));
  close.onclick = () => modal.close();
  modal.prepend(close);
  modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const bounds = modal.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      modal.close();
  });
});
