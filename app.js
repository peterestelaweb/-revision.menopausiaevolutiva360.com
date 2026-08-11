const facetContent = {
  comprender: {
    index: "01 / 04",
    title: "Lo que notas merece contexto.",
    body: "Diferenciar información fiable, experiencia personal y señales que conviene consultar ayuda a tomar decisiones con más calma.",
  },
  observar: {
    index: "02 / 04",
    title: "Tu experiencia no tiene que parecerse a la de otra mujer.",
    body: "Observar cómo cambia tu descanso, tu ánimo o tu rutina puede ayudarte a preparar preguntas más útiles, sin convertir cada sensación en un diagnóstico.",
  },
  cuidarte: {
    index: "03 / 04",
    title: "Los pasos posibles cuentan más que la rutina perfecta.",
    body: "El autocuidado empieza por decisiones que caben en un martes normal: descanso, movimiento, alimentación y tiempo propio con expectativas realistas.",
  },
  acompanada: {
    index: "04 / 04",
    title: "Pedir apoyo también es una forma de cuidarte.",
    body: "Una conversación respetuosa puede aliviar la sensación de vivir esta etapa en silencio y ayudarte a distinguir acompañamiento, educación y atención sanitaria.",
  },
};

const body = document.body;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navigationLinks = [...document.querySelectorAll(".site-nav a")];
const tabs = [...document.querySelectorAll(".facet-tab")];
const panel = document.querySelector(".facet-panel");
const panelCounter = panel?.querySelector(".facet-counter");
const panelTitle = panel?.querySelector("h3");
const panelBody = panel?.querySelector("p:last-child");

requestAnimationFrame(() => body.classList.add("page-ready"));

function setMenu(open) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector(".sr-only").textContent = open
    ? "Cerrar navegación"
    : "Abrir navegación";
  navigation.classList.toggle("is-open", open);
  body.classList.toggle("nav-open", open);
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

navigationLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

function activateFacet(tab, moveFocus = false) {
  const content = facetContent[tab.dataset.facet];
  if (!content || !panel || !panelCounter || !panelTitle || !panelBody) return;

  tabs.forEach((item) => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });

  panel.classList.remove("is-updating");
  void panel.offsetWidth;
  panelCounter.textContent = content.index;
  panelTitle.textContent = content.title;
  panelBody.textContent = content.body;
  panel.setAttribute("aria-labelledby", tab.id);
  panel.classList.add("is-updating");

  if (moveFocus) tab.focus();
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateFacet(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
      return;
    }

    event.preventDefault();
    let nextIndex = index;
    if (["ArrowRight", "ArrowDown"].includes(event.key)) nextIndex = (index + 1) % tabs.length;
    if (["ArrowLeft", "ArrowUp"].includes(event.key)) nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    activateFacet(tabs[nextIndex], true);
  });
});
