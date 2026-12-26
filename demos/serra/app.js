const modal = $("dialog");
const grind = $("#config").elements.grind;
const recipes = [
  [
    t("Em grãos", "Whole beans"),
    t(
      "Moa na hora para preservar o aroma.",
      "Grind just before brewing to preserve the aroma.",
    ),
  ],
  [
    t("Moagem média", "Medium grind"),
    t(
      "15 g de café para 250 ml de água. Cada pacote rende 16 coados.",
      "15 g per 250 ml of water. Each bag makes 16 pour-overs.",
    ),
  ],
  [
    t("Moagem grossa", "Coarse grind"),
    t(
      "18 g para 300 ml de água. Deixe em infusão por 4 minutos.",
      "18 g per 300 ml of water. Steep for 4 minutes.",
    ),
  ],
  [
    t("Moagem fina", "Fine grind"),
    t(
      "Use 18 g por espresso duplo. Extraia por 25 a 30 segundos.",
      "18 g per double espresso. Extract for 25 to 30 seconds.",
    ),
  ],
];
const bag = Array(recipes.length).fill(0);
function recommend() {
  const [label, recipe] = recipes[grind.value];
  $("#grind").textContent = label;
  $("#recipe").textContent = recipe;
}
$("#config").onchange = recommend;
const price = (n) =>
  new Intl.NumberFormat(t("pt-BR", "en-US"), {
    style: "currency",
    currency: "BRL",
  }).format(48 * n);
let qty = 1;
function change(n) {
  qty = Math.max(1, n);
  $("#qty").textContent = qty;
  $("#minus").disabled = qty === 1;
  $("#amount").textContent = price(qty);
}
function view(id, title) {
  for (const panel of ["config", "cart", "success"])
    $("#" + panel).hidden = id !== panel;
  $("#title").textContent = title;
  if (!modal.open) modal.showModal();
  else $(".dismiss").focus();
}
$$("[data-shop]").forEach(
  (button) =>
    (button.onclick = () => {
      if (button.closest("#preparo")) {
        const selected = Array.from($$("details")).findIndex((row) => row.open);
        if (selected >= 0) grind.value = String(selected + 1);
      }
      recommend();
      change(1);
      view("config", t("Café da Serra", "Serra Coffee"));
    }),
);
$("#plus").onclick = () => change(qty + 1);
$("#minus").onclick = () => change(qty - 1);
function renderBag() {
  const count = bag.reduce((a, b) => a + b, 0);
  $("#count").textContent = count;
  $("#total").hidden = $("#checkout").hidden = !count;
  $("#total strong").textContent = price(count);
  const items = $("#items");
  items.textContent = count
    ? ""
    : t("Sua sacola está vazia.", "Your bag is empty.");
  bag.forEach((n, i) => {
    if (!n) return;
    const row = document.createElement("div");
    row.className = "row";
    const name = recipes[i][0];
    row.dataset.grind = i;
    row.innerHTML = `<div><b>${name}</b>${price(n)}</div><div class="step"><button aria-label="${t("Remover", "Remove")} · ${name}">−</button><output>${n}</output><button aria-label="${t("Adicionar", "Add")} · ${name}">+</button></div>`;
    row.querySelectorAll("button").forEach(
      (button, j) =>
        (button.onclick = () => {
          bag[i] += j ? 1 : -1;
          renderBag();
          const updated = items.querySelector('[data-grind="' + i + '"]');
          (updated?.querySelectorAll("button")[j] || $(".more")).focus();
        }),
    );
    items.append(row);
  });
}
function openBag() {
  renderBag();
  view("cart", t("Sua sacola", "Your bag"));
}
$(".bag").onclick = openBag;
$("#config").onsubmit = (event) => {
  event.preventDefault();
  bag[grind.value] += qty;
  openBag();
};
$("#checkout").onclick = () => {
  bag.fill(0);
  renderBag();
  view("success", t("Tudo pronto!", "All done!"));
};
