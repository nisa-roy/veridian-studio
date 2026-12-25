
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

function openMaren() {
  if (!marenWorld) return;

  marenWorld.classList.add("is-entering");
  marenWorld.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";
}

function closeMaren() {
  if (!marenWorld) return;

  marenWorld.classList.remove("is-entering");
  marenWorld.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";
}

marenExit.addEventListener("click", closeMaren);

