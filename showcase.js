const projects = [
  {
    id: "pulseguard-identity",
    title: "PulseGuard: NeoNet",
    category: "brand",
    categoryLabel: "Brand system",
    subtitle: "A universe built on signal",
    description: "The visual language shaping an original cyberpunk game universe.",
    rank: 98,
    updated: "2026-11-18",
    year: "2026",
    image: "Images/Pulseguard-NeoNet.png",
    visual: "art-neo",
    visualTitle: "PULSE<br>GUARD",
    visualSubtitle: "NEONET / 2688",
    stamp: "WORLD SYSTEM 01",
    summary: "A coherent identity for a fractured digital world — where every character, faction, and interface feels like it belongs to the same signal.",
    body: "PulseGuard: NeoNet is the foundation of RezgariTech’s original science-fiction game universe. The identity connects its in-world technology, operative characters, and visual tone into one recognizable language, designed to flex from the game itself to the stories around it.",
    components: ["World identity", "Character language", "Interface direction", "Visual tone"],
    focus: ["Original IP", "Worldbuilding", "Visual design"],
    projectUrl: "pulseguard-nn.html",
    size: "card-wide",
  },
  {
    id: "neonet-protocol",
    title: "NeoNet Protocol",
    category: "world",
    categoryLabel: "Game world",
    subtitle: "A new entry point to the network",
    description: "A second lens into the NeoNet: fast, bright, and built for discovery.",
    rank: 92,
    updated: "2026-10-28",
    year: "2026",
    image: "Images/PulseGuard-NeoNet-Protocol.png",
    visual: "art-protocol",
    visualTitle: "NEONET<br>PROTOCOL",
    visualSubtitle: "PLUG IN / OVERRIDE",
    stamp: "GAME MODULE 02",
    summary: "A complementary game experience that expands the NeoNet setting while giving its own characters and encounters room to stand apart.",
    body: "The Protocol module carries the same underlying world logic into a distinct, more kinetic expression. Its brighter palette and clear entry-point language make the experience feel connected to the universe without repeating the original visual treatment.",
    components: ["Game module", "World continuity", "Distinct visual treatment", "Character entry points"],
    focus: ["Game design", "Original IP", "Experience"],
    projectUrl: "pulseguard-nnp.html",
    size: "card-tall",
  },
  {
    id: "signal-language",
    title: "The Signal Language",
    category: "framework",
    categoryLabel: "Creative framework",
    subtitle: "A grammar for strange worlds",
    description: "Rules for making every signal, symbol, and system feel native to its world.",
    rank: 87,
    updated: "2026-10-02",
    year: "2026",
    visual: "art-language",
    visualTitle: "SIGNAL<br>≠ NOISE",
    visualSubtitle: "A VISUAL GRAMMAR",
    stamp: "FRAMEWORK 03",
    summary: "A practical visual grammar that turns worldbuilding into consistent, readable design decisions.",
    body: "A setting feels more believable when its details speak the same language. This framework maps a world’s core ideas to repeatable visual cues, helping interfaces, symbols, and story details feel like parts of one living place.",
    components: ["Core world principles", "Visual cue library", "Interface rules", "Consistency checks"],
    focus: ["Worldbuilding", "Design systems", "Clarity"],
  },
  {
    id: "worldbuilding-field-guide",
    title: "Worldbuilding Field Guide",
    category: "playbook",
    categoryLabel: "Studio playbook",
    subtitle: "Start with what matters",
    description: "A focused route from one strong premise to a world worth exploring.",
    rank: 82,
    updated: "2026-08-14",
    year: "2026",
    visual: "art-playbook",
    visualTitle: "FIELD<br>GUIDE FOR<br>INNER WORLDS",
    visualSubtitle: "OBSERVE / CONNECT / BUILD",
    stamp: "PLAYBOOK 04",
    summary: "A set of prompts and principles for building depth without losing the player in the lore.",
    body: "A useful worldbuilding process starts with the experience, not a pile of backstory. This playbook connects premise, place, character, and player curiosity, keeping each creative choice pointed toward a world people want to enter.",
    components: ["Premise prompts", "Place & culture", "Character anchors", "Player discovery"],
    focus: ["Story craft", "Game design", "Process"],
    size: "card-wide",
  },
  {
    id: "living-worlds",
    title: "Living Worlds Framework",
    category: "framework",
    categoryLabel: "Creative framework",
    subtitle: "Make the parts belong together",
    description: "A connective structure for characters, places, mechanics, and lore.",
    rank: 76,
    updated: "2026-06-07",
    year: "2026",
    visual: "art-framework",
    visualTitle: "ONE WORLD.<br>MANY THREADS.",
    visualSubtitle: "A SYSTEMS MAP",
    stamp: "FRAMEWORK 05",
    summary: "A world is more than its map. This framework links its moving parts into a cohesive, playable whole.",
    body: "From a character’s tools to the shape of a city, details gain meaning through their relationships. This studio framework helps map those connections so setting, gameplay, and story reinforce one another rather than compete for attention.",
    components: ["World pillars", "System relationships", "Player-facing details", "Narrative feedback"],
    focus: ["Systems thinking", "Narrative design", "Game worlds"],
  },
  {
    id: "indie-studio-toolkit",
    title: "Indie Studio Toolkit",
    category: "playbook",
    categoryLabel: "Studio playbook",
    subtitle: "Make the next decision clearer",
    description: "Lightweight creative tools for making ambitious work with a small team.",
    rank: 69,
    updated: "2026-03-19",
    year: "2026",
    visual: "art-toolkit",
    visualTitle: "MAKE<br>ROOM TO<br>MAKE.",
    visualSubtitle: "SMALL TEAM / CLEAR INTENT",
    stamp: "PLAYBOOK 06",
    summary: "A collection of practical ways to protect creative focus and keep a small team moving.",
    body: "Ambition needs a process that fits the people doing the work. This evolving toolkit gathers lightweight planning, creative review, and decision-making practices that help a small studio turn a big idea into steady progress.",
    components: ["Creative brief", "Decision principles", "Review rhythm", "Scope check-ins"],
    focus: ["Indie development", "Creative process", "Team craft"],
  },
];

const grid = document.querySelector("#showcase-grid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const sortControl = document.querySelector("#sort-order");
const resultsNote = document.querySelector("#results-note");
const detailDialog = document.querySelector("#detail-dialog");
const closeButton = document.querySelector(".dialog-close");
const previousButton = document.querySelector("#carousel-prev");
const nextButton = document.querySelector("#carousel-next");
const carouselPosition = document.querySelector("#carousel-position");
const carouselProgress = document.querySelector(".carousel-progress");
const carouselProgressFill = document.querySelector("#carousel-progress-fill");
let activeFilter = "all";

document.querySelectorAll(".current-year").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

function createArtwork(project, dialog = false) {
  const artwork = document.createElement("div");
  artwork.className = `card-art ${project.visual}${dialog ? " dialog-cover" : ""}`;
  if (dialog) artwork.id = "dialog-cover";

  if (project.image) {
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = "";
    image.loading = "lazy";
    artwork.append(image);
  } else {
    const orbit = document.createElement("span");
    orbit.className = "art-orbit";
    orbit.setAttribute("aria-hidden", "true");
    artwork.append(orbit);

    const title = document.createElement("span");
    title.className = "art-title";
    title.innerHTML = project.visualTitle;
    if (project.visualSubtitle) {
      const subtitle = document.createElement("span");
      subtitle.className = "art-subtitle";
      subtitle.textContent = project.visualSubtitle;
      title.append(subtitle);
    }
    artwork.append(title);
    if (project.stamp) {
      const stamp = document.createElement("span");
      stamp.className = "art-stamp";
      stamp.textContent = project.stamp;
      artwork.append(stamp);
    }
  }

  return artwork;
}

function createCard(project, index, total) {
  const article = document.createElement("article");
  article.className = `work-card ${project.size || ""}`;
  article.setAttribute("aria-roledescription", "slide");
  article.setAttribute("aria-label", `${project.title}, ${index + 1} of ${total}`);
  article.style.animationDelay = `${Math.min(index, 5) * 45}ms`;

  const button = document.createElement("button");
  button.className = "card-open";
  button.type = "button";
  button.setAttribute("aria-label", `View ${project.title} details`);
  button.addEventListener("click", () => openDetails(project));

  const artwork = createArtwork(project);
  const arrow = document.createElement("span");
  arrow.className = "card-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  artwork.append(arrow);
  button.append(artwork);

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const category = document.createElement("span");
  category.textContent = project.categoryLabel;
  const rank = document.createElement("span");
  rank.className = "card-rank";
  rank.textContent = `IMPACT ${String(project.rank).padStart(2, "0")}`;
  meta.append(category, rank);

  const titleRow = document.createElement("div");
  titleRow.className = "card-title-row";
  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = project.title;
  const year = document.createElement("span");
  year.className = "card-year";
  year.textContent = project.year;
  titleRow.append(title, year);

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = project.description;
  button.append(meta, titleRow, description);
  article.append(button);
  return article;
}

function getVisibleProjects() {
  const visible = projects.filter((project) => activeFilter === "all" || project.category === activeFilter);
  switch (sortControl.value) {
    case "newest":
      return visible.sort((a, b) => b.updated.localeCompare(a.updated) || b.rank - a.rank);
    case "az":
      return visible.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return visible.sort((a, b) => b.rank - a.rank);
  }
}

function renderProjects() {
  const visibleProjects = getVisibleProjects();
  grid.replaceChildren();

  if (visibleProjects.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "Nothing in this collection just yet.";
    grid.append(emptyState);
  } else {
    visibleProjects.forEach((project, index) => {
      grid.append(createCard(project, index, visibleProjects.length));
    });
  }

  const sortLabels = {
    impact: "ranked by studio impact",
    newest: "most recently updated",
    az: "alphabetical order",
  };
  resultsNote.textContent = `${String(visibleProjects.length).padStart(2, "0")} selected works · ${sortLabels[sortControl.value]}`;
  grid.scrollLeft = 0;
  updateCarouselControls();
}

function getCurrentSlideIndex() {
  const cards = [...grid.querySelectorAll(".work-card")];
  if (cards.length < 2) return 0;

  const leftEdge = grid.getBoundingClientRect().left;
  return cards.reduce((closestIndex, card, index) => {
    const closestDistance = Math.abs(cards[closestIndex].getBoundingClientRect().left - leftEdge);
    const distance = Math.abs(card.getBoundingClientRect().left - leftEdge);
    return distance < closestDistance ? index : closestIndex;
  }, 0);
}

function updateCarouselControls() {
  const cards = grid.querySelectorAll(".work-card");
  const count = cards.length;
  const currentIndex = getCurrentSlideIndex();
  const atStart = grid.scrollLeft <= 1;
  const atEnd = grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 1;

  previousButton.disabled = atStart || count < 2;
  nextButton.disabled = atEnd || count < 2;
  document.querySelector(".carousel-controls").hidden = count < 2;
  carouselPosition.textContent = `${String(count ? currentIndex + 1 : 0).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
  carouselProgress.setAttribute("aria-valuemax", String(Math.max(count, 1)));
  carouselProgress.setAttribute("aria-valuenow", String(count ? currentIndex + 1 : 1));
  carouselProgressFill.style.width = `${count ? ((currentIndex + 1) / count) * 100 : 0}%`;
}

function moveCarousel(direction) {
  const cards = [...grid.querySelectorAll(".work-card")];
  const target = cards[getCurrentSlideIndex() + direction];
  if (!target) return;

  const left = grid.scrollLeft + target.getBoundingClientRect().left - grid.getBoundingClientRect().left;
  grid.scrollTo({ left, behavior: "smooth" });
}

function updateFilterCounts() {
  document.querySelectorAll("[data-count]").forEach((count) => {
    const category = count.dataset.count;
    const total = category === "all"
      ? projects.length
      : projects.filter((project) => project.category === category).length;
    count.textContent = String(total).padStart(2, "0");
  });
}

function openDetails(project) {
  document.querySelector("#dialog-cover").replaceWith(createArtwork(project, true));

  document.querySelector("#detail-kicker").textContent =
    `${project.categoryLabel} / ${project.year} / Impact ${project.rank}`;
  document.querySelector("#detail-title").textContent = project.title;
  document.querySelector("#detail-summary").textContent = project.summary;
  document.querySelector("#detail-body").textContent = project.body;

  const list = document.querySelector("#detail-list");
  list.replaceChildren();
  project.components.forEach((component) => {
    const item = document.createElement("li");
    item.textContent = component;
    list.append(item);
  });

  const tags = document.querySelector("#detail-tags");
  tags.replaceChildren();
  project.focus.forEach((focus) => {
    const tag = document.createElement("span");
    tag.className = "detail-tag";
    tag.textContent = focus;
    tags.append(tag);
  });

  const link = document.querySelector("#detail-link");
  if (project.projectUrl) {
    link.href = project.projectUrl;
    link.hidden = false;
  } else {
    link.hidden = true;
  }
  detailDialog.showModal();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects();
  });
});

sortControl.addEventListener("change", renderProjects);
previousButton.addEventListener("click", () => moveCarousel(-1));
nextButton.addEventListener("click", () => moveCarousel(1));
grid.addEventListener("scroll", updateCarouselControls, { passive: true });
window.addEventListener("resize", updateCarouselControls);
closeButton.addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});

updateFilterCounts();
renderProjects();
