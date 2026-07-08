const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const pinMessage = document.querySelector("#pinMessage");
document.querySelectorAll(".scene-pin").forEach((pin) => {
  pin.addEventListener("click", () => {
    pinMessage.textContent = pin.dataset.pin;
  });
});

const filters = document.querySelectorAll(".filter");
const serviceCards = document.querySelectorAll(".service-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;
    serviceCards.forEach((card) => {
      const show = filter === "todos" || card.dataset.category === filter;
      card.classList.toggle("hide", !show);
    });
  });
});

const projects = {
  parque: {
    eyebrow: "Parque familiar",
    title: "Un espacio seguro para convivencia diaria.",
    text:
      "Priorizamos superficies amortiguantes, circulaciones claras, mobiliario resistente, iluminación y juegos por rango de edad para reducir mantenimiento y elevar uso.",
    art: "parque-art",
    bullets: [
      "Diagnóstico del área existente",
      "Suministro e instalación de equipamiento",
      "Entrega con limpieza, nivelación y pruebas"
    ]
  },
  ciclovia: {
    eyebrow: "Corredor ciclista",
    title: "Movilidad visible, continua y segura.",
    text:
      "Trabajamos trazos legibles, confinamiento, pintura de alto desgaste, cruces protegidos y señalización para integrar la ciclovía al flujo urbano.",
    art: "ciclovia-art",
    bullets: [
      "Trazo y preparación de superficie",
      "Confinadores, pintura y señalización",
      "Cruces, accesos y puntos de conexión"
    ]
  },
  vialidad: {
    eyebrow: "Rehabilitación vial",
    title: "Calles mas claras para peatones y vehiculos.",
    text:
      "Atendemos bacheo, banquetas, guarniciones, rampas, drenaje superficial y senalizacion para recuperar funcionalidad en vias de transito.",
    art: "vialidad-art",
    bullets: [
      "Revision de danos y niveles",
      "Pavimento, guarniciones y rampas",
      "Senalizacion y limpieza de entrega"
    ]
  }
};

const projectButtons = document.querySelectorAll(".project-item");
const projectDetail = document.querySelector("#projectDetail");

projectButtons.forEach((button) => {
  button.addEventListener("click", () => {
    projectButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const project = projects[button.dataset.project];
    projectDetail.innerHTML = `
      <div class="detail-art ${project.art}" aria-hidden="true"></div>
      <div>
        <p class="eyebrow">${project.eyebrow}</p>
        <h3>${project.title}</h3>
        <p>${project.text}</p>
        <ul>${project.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    `;
  });
});

const workType = document.querySelector("#workType");
const areaRange = document.querySelector("#areaRange");
const areaValue = document.querySelector("#areaValue");
const quoteResult = document.querySelector("#quoteResult");
const whatsappLink = document.querySelector("#whatsappLink");
const complexityInputs = document.querySelectorAll("input[name='complexity']");

function formatMoney(value) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    maximumFractionDigits: 0
  }).format(value);
}

function updateQuote() {
  const area = Number(areaRange.value);
  const base = Number(workType.value);
  const complexity = Number(document.querySelector("input[name='complexity']:checked").value);
  const total = Math.round(area * base * complexity);
  const formatted = formatMoney(total);

  areaValue.textContent = `${area.toLocaleString("es-MX")} m2`;
  quoteResult.textContent = formatted;

  const subject = encodeURIComponent("Cotización de obra urbana");
  const body = encodeURIComponent(
    `Hola, quiero cotizar: ${workType.options[workType.selectedIndex].text}. Superficie aproximada: ${area} m2. Rango estimado: ${formatted}.`
  );
  whatsappLink.href = `mailto:complaypark@hotmail.com?subject=${subject}&body=${body}`;
}

workType.addEventListener("change", updateQuote);
areaRange.addEventListener("input", updateQuote);
complexityInputs.forEach((input) => input.addEventListener("change", updateQuote));
updateQuote();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
