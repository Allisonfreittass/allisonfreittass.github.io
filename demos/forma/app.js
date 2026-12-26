const projects = [
  ["Casa do Vale", t("Residencial", "Residential"), "Gonçalves, MG", "2025"],
  [
    t("Apartamento Cedro", "Cedro Apartment"),
    t("Interiores", "Interiors"),
    "Belo Horizonte, MG",
    "2026",
  ],
];
let current = 0;
function change(delta) {
  current = (current + delta + projects.length) % projects.length;
  const [name, type, city, year] = projects[current];
  $$(".photos img").forEach((image, i) => {
    image.classList.toggle("inactive", i !== current);
    image.setAttribute("aria-hidden", i !== current);
  });
  $("#position").textContent = "0" + (current + 1) + " / 02";
  $("#category").textContent = type;
  $("h1").textContent = name;
  $("#location").textContent = city + "   /   " + year;
}
change(0);
$$(".arrows button").forEach(
  (btn, i) => (btn.onclick = () => change(i ? 1 : -1)),
);
const form = $("form");
const modal = $("#request");
document.addEventListener("keydown", (e) => {
  if ($("dialog[open]")) return;
  if (e.key === "ArrowRight") change(1);
  if (e.key === "ArrowLeft") change(-1);
});
const buildings = [
  {
    area: 210,
    service: 0,
    story: t(
      "A varanda liga a sala ao jardim sem degraus. O beiral de concreto faz sombra nas portas de vidro durante a tarde e protege o caminho entre as duas alas da casa.",
      "A step-free veranda connects the living room and garden. A concrete overhang shades the glass doors in the afternoon and shelters the path between the two wings.",
    ),
  },
  {
    area: 92,
    service: 2,
    story: t(
      "A estante ocupa toda a parede lateral para liberar a vista da cidade. A madeira do teto continua nos armários e dá unidade à sala e à cozinha integrada.",
      "A wall of shelving leaves the city view open. The timber ceiling flows into matching cabinets, bringing the kitchen and living room together.",
    ),
  },
];
const details = $("#details");
const reference = $("#example");
$(".see-project").onclick = () => {
  const [name, type, city, year] = projects[current];
  $("#detail-photo").src = $$(".photos img")[current].src;
  $("#name").textContent = name;
  $("#specs").textContent =
    city + " · " + buildings[current].area + " m² · " + year;
  $("#concept").textContent = buildings[current].story;
  details.showModal();
  details.scrollTop = 0;
};
function openForm() {
  form.hidden = false;
  $("#summary").hidden = true;
  modal.showModal();
  modal.scrollTop = 0;
}
$("#inspire").onclick = () => {
  details.close();
  reference.hidden = false;
  $("#example img").src = $("#detail-photo").src;
  $("#example b").textContent = projects[current][0];
  $("select").selectedIndex = buildings[current].service;
  openForm();
};
$("#unlink").onclick = () => {
  reference.hidden = true;
  $("select").focus();
};
$$("main .quote").forEach((btn) => (btn.onclick = openForm));
let lastX = 0,
  lastY = 0;
$("#projetos").addEventListener(
  "touchstart",
  (e) => {
    lastX = e.touches[0].clientX;
    lastY = e.touches[0].clientY;
  },
  { passive: true },
);
$("#projetos").addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].clientX - lastX,
      dy = e.changedTouches[0].clientY - lastY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 1.7 * Math.abs(dy))
      change(dx < 0 ? 1 : -1);
  },
  { passive: true },
);
const idea = $("textarea");
idea.oninput = () =>
  idea.setCustomValidity(
    idea.value.trim() ? "" : t("Descreva o projeto.", "Describe the project."),
  );
form.onsubmit = (e) => {
  e.preventDefault();
  $("#summary h3").textContent =
    $("select").value + " · " + $("input").value + " m²";
  $("#idea").textContent = idea.value.trim();
  const lines = [
    t(
      "Forma Arquitetura · Resumo do projeto",
      "Forma Architecture · Project brief",
    ),
    $("#summary h3").textContent,
  ];
  if (!reference.hidden)
    lines.push(
      t("Referência — ", "Inspiration — ") + $("#example b").textContent,
    );
  lines.push(
    "",
    idea.value.trim(),
    "",
    t(
      "Simulação. Nenhuma informação foi enviada.",
      "Demo. No information was sent.",
    ),
  );
  const download = $("#download");
  if (download.hasAttribute("href")) URL.revokeObjectURL(download.href);
  download.href = URL.createObjectURL(
    new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" }),
  );
  form.hidden = true;
  $("#summary").hidden = false;
  $("#download").focus();
};
$("#summary .revise").onclick = () => {
  $("#summary").hidden = true;
  form.hidden = false;
  $("select").focus();
};
