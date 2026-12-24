
const wardrobe = document.getElementById("wardrobe");
const wardrobeToggle = document.getElementById("wardrobeToggle");
const enterButton = document.getElementById("enterButton");
const instruction = document.getElementById("wardrobeInstruction");

const discoveryPanel = document.getElementById("discoveryPanel");
const closePanel = document.getElementById("closePanel");

const panelEyebrow = document.getElementById("panelEyebrow");
const panelTitle = document.getElementById("panelTitle");
const panelDescription = document.getElementById("panelDescription");

const discoveries = {
  jewellery: {
    eyebrow: "THE JEWELLERY DRAWER",
    title: "The Finishing Touch",
    description:
      "An assortment of considered details: sculptural earrings, delicate gold chains and pieces designed to become part of your signature.",
    visual: "jewellery"
  },

  accessories: {
    eyebrow: "THE ACCESSORIES DRAWER",
    title: "The Little Luxuries",
    description:
      "Silk scarves, statement belts and the finishing details that transform an outfit into something entirely your own.",
    visual: "accessories"
  },

  secrets: {
    eyebrow: "A PRIVATE DISCOVERY",
    title: "The Things We Keep",
    description:
      "A collection of small treasures, personal keepsakes and unexpected details hidden within the House.",
    visual: "secrets"
  },

  bag: {
    eyebrow: "AN INSIDE LOOK",
    title: "What's in the Bag?",
    description:
      "A little peek inside the MAREN handbag: a silk scarf, a handwritten note, a lipstick and a few things best kept close.",
    visual: "bag"
  }
};

function setWardrobe(open) {
  wardrobe.classList.toggle("open", open);

  wardrobeToggle.innerHTML = open
    ? 'CLOSE THE WARDROBE <span>↙</span>'
    : 'OPEN THE WARDROBE <span>↗</span>';

  instruction.textContent = open
    ? "EXPLORE THE DRAWERS AND DISCOVER WHAT'S INSIDE"
    : "A WORLD WAITING BEHIND CLOSED DOORS";
}

wardrobeToggle.addEventListener("click", () => {
  setWardrobe(!wardrobe.classList.contains("open"));
});

enterButton.addEventListener("click", () => {
  document.getElementById("experience").scrollIntoView({
    behavior: "smooth"
  });

  setWardrobe(true);
});

function showDiscovery(item) {
  const content = discoveries[item];

  if (!content) return;

  panelEyebrow.textContent = content.eyebrow;
  panelTitle.textContent = content.title;
  panelDescription.textContent = content.description;

  discoveryPanel.classList.add("visible");

  discoveryPanel.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

document.querySelectorAll(".drawer").forEach(drawer => {
  drawer.addEventListener("click", () => {
    showDiscovery(drawer.dataset.drawer);
  });
});

document.getElementById("bagButton").addEventListener("click", () => {
  showDiscovery("bag");
});

closePanel.addEventListener("click", () => {
  discoveryPanel.classList.remove("visible");
});
