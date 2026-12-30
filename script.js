const menuButton = document.querySelector("#menu-button");
const sidebar = document.querySelector("#sidebar");
const sidebarBackdrop = document.querySelector("#sidebar-backdrop");

function setMenuOpen(isOpen) {
  sidebar.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  sidebarBackdrop.hidden = !isOpen;
}

menuButton.addEventListener("click", () => {
  setMenuOpen(!sidebar.classList.contains("is-open"));
});

sidebarBackdrop.addEventListener("click", () => setMenuOpen(false));

sidebar.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebar.classList.contains("is-open")) {
    setMenuOpen(false);
  }
});

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const message = String(formData.get("message")).trim();
  const subject = encodeURIComponent(`Website message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\n\nMessage:\n${message}`);

  window.location.href = `mailto:${contactForm.dataset.recipient}?subject=${subject}&body=${body}`;
  
});
