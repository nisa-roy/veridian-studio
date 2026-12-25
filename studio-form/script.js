
const laptop = document.getElementById("laptop");
const powerButton = document.getElementById("powerButton");
const screenContent = document.getElementById("screenContent");

let isOpen = false;

const projects = {
  maren: {
    name: "MAREN",
    category: "01 — FASHION & LIFESTYLE",
    description:
      "A luxury fashion and lifestyle publication exploring fashion, beauty, culture and the art of everyday living.",
    services: [
      "Fashion Editorial",
      "Digital Magazine",
      "Art Direction",
      "Brand Identity"
    ]
  },

  forma: {
    name: "FORMA OBJECTS",
    category: "02 — INTERIORS & HOMEWARE",
    description:
      "A contemporary interiors and homeware brand celebrating considered objects, sculptural forms and beautiful everyday spaces.",
    services: [
      "Visual Identity",
      "Product Catalogue",
      "Website Design",
      "Campaign Design"
    ]
  },

  sunday: {
    name: "SUNDAY RITUAL",
    category: "03 — BEAUTY & WELLNESS",
    description:
      "A modern beauty and wellness brand built around thoughtful rituals, skincare and the quieter moments of everyday life.",
    services: [
      "Branding",
      "Packaging",
      "Social Campaigns",
      "Creative Direction"
    ]
  },
};

const directoryHTML = `
  <div class="screen-bar">
    <span>STUDIO FORM</span>
    <span>PROJECT DIRECTORY</span>
  </div>

  <div class="screen-main">
    <p>WELCOME TO OUR WORLD</p>
    <h2>A collection<br>of creative worlds.</h2>
    <span>SELECT A PROJECT TO EXPLORE</span>

    <div class="project-list">
      <button data-project="maren">01 — MAREN ↗</button>
      <button data-project="forma">02 — FORMA OBJECTS ↗</button>
      <button data-project="sunday">03 — SUNDAY RITUAL ↗</button>
    </div>
  </div>
`;

function openLaptop() {
  isOpen = true;
  laptop.classList.add("is-open");
  powerButton.textContent = "CLOSE THE STUDIO ↗";
}
function closeLaptop() {
  isOpen = false;
  laptop.classList.remove("is-open");
  powerButton.textContent = "OPEN THE STUDIO ↗";

  // Return to the project directory next time it opens.
  screenContent.innerHTML = directoryHTML;
}

powerButton.addEventListener("click", () => {
  if (isOpen) {
    closeLaptop();
  } else {
    openLaptop();
  }
});

function showProject(projectId) {
  const project = projects[projectId];

  if (!project) return;

  const servicesHTML = project.services
    .map(service => `<span>${service}</span>`)
    .join("");

  const enterButton = projectId === "maren"
    ? `<button class="maren-deep-dive" data-enter-maren>
         TAKE A DEEP DIVE ↗
       </button>`
    : "";

  screenContent.innerHTML = `
    <div class="screen-bar">
      <span>STUDIO FORM</span>
      <span>SELECTED PROJECT</span>
    </div>

    <div class="project-detail">

      <button class="project-back" data-back>
        ← BACK TO PROJECTS
      </button>

      <p class="project-category">${project.category}</p>

      <h2>${project.name}</h2>

      <p class="project-description">
        ${project.description}
      </p>

      <div class="project-services">
        ${servicesHTML}
      </div>

      ${enterButton}

    </div>
  `;
}
// Handle project selections and the back button.
screenContent.addEventListener("click", event => {
const projectButton = event.target.closest("[data-project]");
const backButton = event.target.closest("[data-back]");
const enterButton = event.target.closest("[data-enter-maren]");
  if (enterButton) {
  openMaren();
}
  if (projectButton) {
    showProject(projectButton.dataset.project);
  }

  if (backButton) {
    screenContent.innerHTML = directoryHTML;
  }
});

/* MAREN TRANSITION */

const marenWorld = document.getElementById("marenWorld");
const marenExit = document.getElementById("marenExit");

let running = [];
let entering = false;

function openMaren() {
  if (!marenWorld || entering) return;
  entering = true;

  const screen = document.querySelector(".laptop-screen");
  const r = screen.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  marenWorld.style.setProperty("--x", x + "px");
  marenWorld.style.setProperty("--y", y + "px");
  document.body.style.overflow = "hidden";

  const reveal = () => {
    marenWorld.classList.add("is-entering");
    marenWorld.setAttribute("aria-hidden", "false");
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return reveal();

  document.querySelector(".hero").style.overflow = "visible";
  screen.style.zIndex = 50;
  const area = document.querySelector(".laptop-area");
area.style.position = "relative";
area.style.zIndex = 100;
  screen.style.transformOrigin = "center";
document.querySelector(".laptop-base").style.visibility = "hidden";
  const scale = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.15;
  const zoom = screen.animate(
    { translate: `${innerWidth / 2 - x}px ${innerHeight / 2 - y}px`, scale },
    { duration: 1300, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" }
  );

  const portal = document.body.appendChild(document.createElement("div"));
  portal.className = "portal";
  portal.style.left = "50%";
  portal.style.top = "50%";
  portal.animate(
    [{ opacity: 0, scale: 0.1, rotate: "0deg" },
     { opacity: 0.85, scale: 1, rotate: "160deg", offset: 0.65 },
     { opacity: 0, scale: 1.3, rotate: "240deg" }],
    { duration: 2200, delay: 500, fill: "both" }
  ).onfinish = () => portal.remove();

  running = [zoom];
  setTimeout(() => {
    marenWorld.style.setProperty("--x", "50%");
    marenWorld.style.setProperty("--y", "50%");
    reveal();
  }, 1100);
}

function closeMaren() {
  entering = false;
  running.forEach(a => a.cancel());
  document.querySelector(".hero").style.overflow = "";
  document.querySelector(".laptop-screen").style.zIndex = "";
  marenWorld.classList.remove("is-entering");
  marenWorld.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  document.querySelector(".laptop-screen").style.transformOrigin = "";
document.querySelector(".laptop-base").style.visibility = "";
  document.querySelector(".laptop-area").style.zIndex = "";
}

marenExit.addEventListener("click", closeMaren);
addEventListener("keydown", e => {
  if (e.key === "Escape" && entering) closeMaren();
});
