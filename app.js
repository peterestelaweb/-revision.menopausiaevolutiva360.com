const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
const navigationLinks = [...document.querySelectorAll(".site-nav a")];
const reviewForm = document.querySelector("[data-review-form]");
const formStatus = reviewForm?.querySelector(".form-status");

function setMenu(open) {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.querySelector(".sr-only").textContent = open ? "Cerrar navegación" : "Abrir navegación";
  navigation.classList.toggle("is-open", open);
}

menuButton?.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
navigationLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

reviewForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!reviewForm.checkValidity()) {
    reviewForm.reportValidity();
    return;
  }
  formStatus.textContent = "Esta versión de revisión no envía ni almacena datos. Activaremos la solicitud solo tras completar privacidad, condiciones y proveedor.";
});
