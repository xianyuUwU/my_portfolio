const projects = [
  {
    number: "PROJECT / 01",
    title: "Memory Merchant",
    type: "UNITY · GAME DEVELOPMENT",
    description: "An immersive narrative puzzle game about memories, identity and the stories we keep.",
    symbol: "✧",
    accent: "#4285e9",
    background: "#e4efff",
    link: "#"
  },
  {
    number: "PROJECT / 02",
    title: "Web & UI Experiments",
    type: "HTML · CSS · JAVASCRIPT",
    description: "A collection of web projects, interface explorations and small creative experiments.",
    symbol: "⌘",
    accent: "#e66c63",
    background: "#ffe9e5",
    link: "#"
  }
];

const projectGrid = document.querySelector("#project-grid");
projectGrid.innerHTML = projects.map((project) => `
  <a class="project-card reveal" href="${project.link}" style="--card-accent:${project.accent};--card-bg:${project.background}">
    <div class="project-visual">
      <span class="project-number">${project.number}</span>
      <span class="project-symbol" aria-hidden="true">${project.symbol}</span>
      <span class="project-type">${project.type}</span>
    </div>
    <div class="project-info">
      <div><h3>${project.title}</h3><p>${project.description}</p></div>
      <span class="project-arrow" aria-hidden="true">↗</span>
    </div>
  </a>
`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Reveal content as it enters the viewport. Reduced-motion users see content immediately.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}
