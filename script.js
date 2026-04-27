const config = window.ServiTecConfig || {};
const WHATSAPP_NUMBER = config.phoneWhatsApp || "";
const PHONE_TEL = config.phoneTel || "";
const DEFAULT_MESSAGE = config.defaultMessage || "Hola Servi-Tec, necesito servicio técnico 24 hs. Estoy en Buenos Aires.";

const pressureValue = document.querySelector("#pressureValue");
const whatsappLinks = document.querySelectorAll(".js-whatsapp");
const phoneLinks = document.querySelectorAll(".js-phone-link");
const problemButtons = document.querySelectorAll(".problem-card");
const selectedProblem = document.querySelector("#selectedProblem");
const messagePreview = document.querySelector("#messagePreview");
const diagnosisCard = document.querySelector(".diagnosis-card");
const diagnosisCta = document.querySelector("#diagnosisCta");

let activeMessage = DEFAULT_MESSAGE;

function buildWhatsappUrl(message = activeMessage) {
  if (!WHATSAPP_NUMBER || config.isPhonePlaceholder) return "#contacto";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function resolveMessage(link) {
  return link.dataset.message || activeMessage;
}

function updatePhoneLinks() {
  phoneLinks.forEach((link) => {
    if (!PHONE_TEL || config.isPhonePlaceholder) {
      link.href = "#contacto";
      link.setAttribute("aria-label", "Teléfono pendiente de configuración");
      return;
    }
    link.href = `tel:${PHONE_TEL}`;
    link.setAttribute("aria-label", `Llamar a ${config.businessName || "Servi-Tec"}`);
  });
}

function updateWhatsappLinks(message = activeMessage) {
  whatsappLinks.forEach((link) => {
    const linkMessage = link === diagnosisCta ? message : resolveMessage(link);
    link.href = buildWhatsappUrl(linkMessage);
    link.target = WHATSAPP_NUMBER && !config.isPhonePlaceholder ? "_blank" : "";
    link.rel = "noopener";
  });
}

function setProblem(button) {
  problemButtons.forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });

  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");

  const problem = button.dataset.problem;
  if (messagePreview) messagePreview.textContent = problem;

  // Flash animation for preview
  if (messagePreview) {
    messagePreview.style.opacity = '0';
    setTimeout(() => {
      messagePreview.style.opacity = '1';
      messagePreview.style.transition = 'opacity 300ms ease';
    }, 50);
  }

  activeMessage = `Hola Servi-Tec. Mi consulta es: ${problem}. Estoy en Buenos Aires y necesito asistencia.`;
  updateWhatsappLinks(activeMessage);
}

problemButtons.forEach((button) => {
  button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
  button.addEventListener("click", () => setProblem(button));
});

// Console metrics are now static (Unidades Libres: 3, ETA: 45m)


// Intersection Observer for scroll animations
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealItems.forEach((item) => observer.observe(item));

// Initialize
updatePhoneLinks();
if (problemButtons.length) {
  setProblem(problemButtons[0]);
} else {
  updateWhatsappLinks();
}

// Navbar dynamic scroll effect
const header = document.querySelector(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }, { passive: true });
}
