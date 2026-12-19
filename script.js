// YOUR DESIGN — script.js

const products = {
  magazine: {
    title: "Custom magazine",
    description: "A mini magazine made around your memories, favorite themes or a special person.",
    image: "images/magazine.jpg",
    prices: ["10 pages — 1,000 DA", "16 pages — 1,500 DA", "22 pages — 2,000 DA"]
  },
  newspaper: {
    title: "Custom newspaper",
    description: "Your story, your little front page.",
    image: "images/journal.jpg",
    prices: ["1 Page — 300 DA", "2 Pages — 450 DA", "2 Pages Recto Verso — 700 DA"]
  },
  frames: {
    title: "Photo frames",
    description: "Choose your favorite photo and the format that fits your space.",
    image: "images/cadre.jpg",
    prices: ["A6 — 450 DA", "A5 — 600 DA", "A4 — 1,000 DA", "A3 — 1,200 DA"]
  },
  posters: {
    title: "Posters",
    description: "Little details for your favourite space.",
    image: "images/poster.jpg",
    prices: ["A5 Poster — 180 DA", "A4 Poster — 200 DA", "A3 Poster — 300 DA"]
  },
  polaroids: {
    title: "Polaroid prints",
    description: "Turn your camera roll into little keepsakes. Pick the pack that suits you.",
    image: "images/polaroid.jpg",
    prices: ["Mini Pack (15) — 300 DA", "Memories Pack (25) — 500 DA", "Bestie Pack (35) — 600 DA", "Big Pack (50) — 1,000 DA"]
  },
  stickers: {
    title: "Logo stickers",
    description: "A cute finishing touch for packaging, gifts and personal projects.",
    image: "images/sticker1.jpg",
    prices: ["20 stickers — 250 DA"]
  }
};

const grid = document.querySelector("#product-grid");
const filters = document.querySelectorAll(".filter");
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  grid.querySelectorAll(".product-card").forEach(card => {
    card.hidden = category !== "all" && card.dataset.category !== category;
  });
}));

const modal = document.querySelector("#product-modal");
const modalContent = document.querySelector("#modal-content");

// Ouverture de la fenêtre (Modal)
document.querySelectorAll(".quick-view").forEach(button => button.addEventListener("click", () => {
  const product = products[button.dataset.product];
  document.querySelector("#modal-title").textContent = product.title;
  
  modalContent.innerHTML = `
    <img src="${product.image}" alt="${product.title}" style="width: 100%; height: auto; border-radius: 4px; margin-bottom: 20px;">
    <p>${product.description}</p>
    <ul>${product.prices.map(price => `<li>${price}</li>`).join("")}</ul>
    <p>Need a different size or a custom idea? Send us a message.</p>
  `;
  
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}));

// Fermeture de la fenêtre
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
document.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", closeModal));
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Menu mobile
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));