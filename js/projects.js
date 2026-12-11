/*
  PROJECT BOOK DATA
  Add a new object to this array for each project.
  spineImage and coverImage are optional. Add your own artwork later.
  Put image files in assets/projects/ and use paths relative to projects.html.
*/
const projects = [
  {
    id: "memory-merchant",
    title: "Memory Merchant",
    category: "Game development",
    year: "2026",
    color: "#A78BFA",
    height: 246,
    spineImage: "", // e.g. "assets/projects/memory-merchant/spine.png"
    coverImage: "", // e.g. "assets/projects/memory-merchant/cover.png"
    subtitle: "An immersive narrative puzzle adventure",
    description: "A memory shop where customers' memories become worlds to explore. This project brings together narrative design, dialogue, puzzles and game development.",
    tags: ["Unity", "Narrative design", "Game development"]
  },
  {
    id: "web-design",
    title: "Web & UI Experiments",
    category: "Web design",
    year: "2025",
    color: "#FFD447",
    height: 220,
    spineImage: "",
    coverImage: "",
    subtitle: "Websites, interfaces and visual experiments",
    description: "A collection of website and interface projects exploring layout, typography, colour and front-end development.",
    tags: ["HTML", "CSS", "JavaScript", "UI design"]
  },
  {
    id: "data-visualisation",
    title: "Data Visualisation",
    category: "Data",
    year: "2025",
    color: "#75C99A",
    height: 235,
    spineImage: "",
    coverImage: "",
    subtitle: "Making information easier to understand",
    description: "A data-focused project exploring how visual storytelling can communicate patterns, trends and insights.",
    tags: ["Python", "Data", "Visualisation"]
  },
  {
    id: "unity-experiments",
    title: "Unity Experiments",
    category: "Prototypes",
    year: "2024",
    color: "#F16F69",
    height: 215,
    spineImage: "",
    coverImage: "",
    subtitle: "Small ideas, prototypes and playful tests",
    description: "A place for smaller experiments, prototypes and things made while learning new tools and techniques.",
    tags: ["Unity", "C#", "Prototyping"]
  },
  {
    id: "more-to-come",
    title: "More to Come",
    category: "Coming soon",
    year: "✳",
    color: "#4285E9",
    height: 230,
    spineImage: "",
    coverImage: "",
    subtitle: "The shelf is still growing",
    description: "New projects and experiments will find their place on this shelf over time.",
    tags: ["In progress"]
  }
];

const bookshelf = document.getElementById("bookshelf");
const shelfWindow = document.getElementById("shelf-window");
const modal = document.getElementById("book-modal");
const modalCover = document.getElementById("modal-cover");
const coverFallback = document.getElementById("cover-fallback");
let lastFocused = null;

function renderBooks() {
  bookshelf.innerHTML = "";
  projects.forEach((project, index) => {
    const book = document.createElement("button");
    book.type = "button";
    book.className = "book";
    book.style.setProperty("--book-color", project.color);
    book.style.setProperty("--book-height", `${project.height || 225}px`);
    if (project.spineImage) {
      book.classList.add("has-spine-image");
      book.style.backgroundImage = `url("${project.spineImage}")`;
    }
    book.setAttribute("aria-label", `Open ${project.title}`);
    book.innerHTML = `
      <span class="book-spine">
        <span class="book-number">
          ${String(index + 1).padStart(2, "0")}
        </span>
        <span class="book-title"></span>
        <span class="book-type"></span>
      </span>

      <span class="book-cover-preview">
        <span class="cover-tape"></span>
        <span class="cover-sticker"></span>
        <span class="cover-label"></span>
        <span class="cover-title"></span>
        <span class="cover-note"></span>
        <span class="cover-year"></span>
      </span>
    `;
    book.querySelector(".cover-title").textContent = project.title;
    book.querySelector(".cover-label").textContent =
      project.coverLabel || project.category;
    book.querySelector(".cover-note").textContent =
      project.coverNote || "";
    book.querySelector(".cover-year").textContent = project.year;

    if (project.coverImage) {
      book.querySelector(".book-cover-preview").style.backgroundImage =
        `url("${project.coverImage}")`;
    }
    book.querySelector(".book-title").textContent = project.title;
    book.querySelector(".book-type").textContent = project.category;
    book.addEventListener("click", () => openBook(project, book));
    bookshelf.appendChild(book);
  });
  document.getElementById("book-count").textContent = `${projects.length} BOOKS ON THE SHELF`;
}

document.querySelectorAll(".book").forEach(book => {
  book.addEventListener("mouseenter", () => {
    document.querySelectorAll(".book").forEach(item => {
      item.classList.remove("is-focused");
    });

    book.classList.add("is-focused");

    requestAnimationFrame(() => {
      const bookRect = book.getBoundingClientRect();
      const shelfRect = shelfWindow.getBoundingClientRect();

      const offset =
        bookRect.left +
        bookRect.width / 2 -
        shelfRect.left -
        shelfWindow.clientWidth / 2;

      shelfWindow.scrollTo({
        left: shelfWindow.scrollLeft + offset,
        behavior: "smooth"
      });
    });
  });

  book.addEventListener("mouseleave", () => {
    book.classList.remove("is-focused");
  });
});
function openBook(project, trigger) {
  lastFocused = trigger;
  modal.style.setProperty("--book-color", project.color);
  modalCover.style.backgroundColor = project.color;
  modalCover.style.backgroundImage = project.coverImage ? `url("${project.coverImage}")` : "none";
  coverFallback.style.display = project.coverImage ? "none" : "flex";
  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-year").textContent = project.year;
  document.getElementById("modal-subtitle").textContent = project.subtitle;
  document.getElementById("modal-description").textContent = project.description;

  const tags = document.getElementById("modal-tags");
  tags.innerHTML = "";
  (project.tags || []).forEach(label => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = label;
    tags.appendChild(tag);
  });

  const link = document.getElementById("project-link");
  if (project.detailPage) {
    link.href = project.detailPage;
    link.hidden = false;
  } else {
    link.hidden = true;
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeBook() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", closeBook));
document.getElementById("shelf-prev").addEventListener("click", () => shelfWindow.scrollBy({ left: -360, behavior: "smooth" }));
document.getElementById("shelf-next").addEventListener("click", () => shelfWindow.scrollBy({ left: 360, behavior: "smooth" }));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeBook();
});
renderBooks();
