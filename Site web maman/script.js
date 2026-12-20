const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const siteHeader = document.querySelector(".site-header");

const updateHeader = () => {
  siteHeader?.classList.toggle("scrolled", window.scrollY > 420);
};

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const phone = data.get("phone");
  const message = data.get("message");
  const subject = encodeURIComponent(`Demande depuis le site - ${name}`);
  const body = encodeURIComponent(
    `Nom : ${name}\nEmail : ${email}\nTéléphone : ${phone || "Non renseigné"}\n\nMessage :\n${message}`
  );

  formStatus.textContent = "Votre messagerie va s'ouvrir pour envoyer la demande.";
  window.location.href = `mailto:cabinet.sablietreboredo@yahoo.fr?subject=${subject}&body=${body}`;
});

const currentYear = document.querySelector("#year");
if (currentYear) currentYear.textContent = new Date().getFullYear();

const legalDialog = document.querySelector("#legal-dialog");
const legalOpen = document.querySelector(".legal-open");
const legalClose = document.querySelector(".legal-close");

legalOpen?.addEventListener("click", () => legalDialog?.showModal());
legalClose?.addEventListener("click", () => legalDialog?.close());
legalDialog?.addEventListener("click", (event) => {
  if (event.target === legalDialog) legalDialog.close();
});
