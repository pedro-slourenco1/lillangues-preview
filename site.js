// Menu no celular, seletor de idioma e cálculo do bilhete. Sem isto a página continua legível e os preços continuam na tabela.
(() => {
  const burger = document.querySelector(".burger"), nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => burger.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  }
  const langs = document.querySelector(".langs");
  if (langs) {
    document.addEventListener("click", (e) => { if (!langs.contains(e.target)) langs.open = false; });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") langs.open = false; });
  }
  const form = document.querySelector(".pass");
  if (!form) return;
  const $ = (id) => document.getElementById(id);
  const fee = Number(form.dataset.fee), tiers = form.dataset.tiers.split(",").map(Number), units = form.dataset.week.split("|");
  const update = () => {
    const pick = form.querySelector("input[name=formula]:checked"), rates = pick.dataset.rates.split(",").map(Number);
    const weeks = Number($("weeks").value);
    const rate = rates[weeks >= tiers[2] ? 2 : weeks >= tiers[1] ? 1 : 0];
    const total = rate * weeks + fee, start = $("start").selectedOptions[0].textContent;
    $("weeks-out").textContent = weeks;
    $("weeks-unit").textContent = units[weeks > 1 ? 1 : 0];
    $("o-name").textContent = pick.dataset.name;
    $("o-rate").textContent = rate + " €";
    $("o-course").textContent = rate * weeks + " €";
    $("o-total").textContent = total + " €";
    const body = [form.dataset.body, "", pick.dataset.name, weeks + " " + units[weeks > 1 ? 1 : 0], start, total + " €"].join("\n");
    $("o-cta").href = "mailto:" + form.dataset.mail + "?subject=" + encodeURIComponent(form.dataset.subject) + "&body=" + encodeURIComponent(body);
  };
  form.addEventListener("input", update);
  update();
})();
