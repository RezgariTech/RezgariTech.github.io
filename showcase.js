const projects = [
  {
    id: "pulseguard-neonet",
    title: "PulseGuard: NeoNet",
    category: "game",
    categoryLabel: "Rezgari Tech / Game",
    description: "A neon roguelike squad RPG set inside a fractured digital network.",
    rank: 98,
    updated: "2026-11-18",
    year: "2026",
    image: "Images/Pulseguard-NeoNet.png",
    visual: "art-pulseguard",
    summary: "An original cyberpunk game world where a squad of operatives defends the NeoNet from rogue AI and digital corruption.",
    body: "PulseGuard: NeoNet is Rezgari Tech’s original science-fiction game universe. Build a squad, explore a fractured network, and take on threats that put the city’s digital world at risk.",
    components: ["Squad-based RPG", "Cyberpunk setting", "Operative characters", "Digital world"],
    focus: ["Game", "Original IP", "Roguelike"],
    projectUrl: "pulseguard-nn.html",
  },
  {
    id: "neonet-protocol",
    title: "PulseGuard: NeoNet Protocol",
    category: "game",
    categoryLabel: "Rezgari Tech / Game",
    description: "A companion experience expanding PulseGuard’s NeoNet setting and cast.",
    rank: 96,
    updated: "2026-10-28",
    year: "2026",
    image: "Images/PulseGuard-NeoNet-Protocol.png",
    visual: "art-protocol",
    summary: "A second entry into the NeoNet universe, carrying its recognizable setting into a distinct game experience.",
    body: "NeoNet Protocol expands the PulseGuard universe with a complementary experience and a different visual expression, while keeping its stories connected to the same digital world.",
    components: ["Game experience", "Shared universe", "Distinct visual direction", "Cyberpunk setting"],
    focus: ["Game", "Original IP", "Worldbuilding"],
    projectUrl: "pulseguard-nnp.html",
  },
  {
    id: "akhibrowser",
    title: "AkhiBrowser",
    category: "browser",
    categoryLabel: "Partner / Browser",
    description: "A privacy-first browser with on-device filters and calmer browsing tools.",
    rank: 92,
    updated: "2026-11-27",
    year: "2026",
    image: "Images/Partners/akhi.svg",
    logo: true,
    visual: "art-akhi",
    summary: "A browser built around privacy and on-device protections, with tools designed to make the web feel calmer and safer.",
    body: "AkhiBrowser is built on Firefox and brings filtering tools directly to the device. Its features include blocking ads and harmful sites, checking images on-device, and removing background music from videos.",
    components: ["Firefox-based browser", "On-device protections", "Image checking", "Windows and Android"],
    focus: ["Privacy", "Browser", "On-device tools"],
    projectUrl: "https://akhibrowser.com",
    external: true,
  },
  {
    id: "minitoon-games",
    title: "Minitoon.Games",
    category: "game",
    categoryLabel: "Partner / Games",
    description: "A growing catalog of bite-sized browser games, from action arenas to card crawls.",
    rank: 90,
    updated: "2026-11-27",
    year: "2026",
    image: "Images/Partners/minitoon.png",
    logo: true,
    visual: "art-minitoon",
    summary: "A collection of casual games made to jump into quickly, with genres ranging from racing and action to cards and puzzles.",
    body: "Minitoon.Games brings a broad set of original mini games together in one browser-based destination. Players can browse the growing catalog and play directly on the site.",
    components: ["Browser games", "Action and arcade", "Card and board games", "Casual play"],
    focus: ["Games", "Browser", "Entertainment"],
    projectUrl: "https://minitoon.games",
    external: true,
  },
  {
    id: "chilledpunks",
    title: "ChilledPunks",
    category: "music",
    categoryLabel: "Partner / Music",
    description: "An independent music platform from Almere for exclusive and unreleased sounds.",
    rank: 86,
    updated: "2026-11-27",
    year: "2026",
    image: "Images/Partners/chilledpunks.png",
    logo: true,
    visual: "art-chilledpunks",
    summary: "An independent music label and platform supporting artists and bringing listeners new music across underground genres.",
    body: "ChilledPunks is an independent music platform based in Almere. Its catalog and community span styles including Lo-Fi, Hip-Hop, House, and Afropop.",
    components: ["Independent label", "Artist platform", "New releases", "Almere-based"],
    focus: ["Music", "Artists", "Independent culture"],
    projectUrl: "https://chilledpunks.com",
    external: true,
  },
  {
    id: "cdgbrands",
    title: "CDGBrands",
    category: "branding",
    categoryLabel: "Partner / Brand building",
    description: "Strategy, identity, and launch tools to help ideas become memorable brands.",
    rank: 82,
    updated: "2026-11-27",
    year: "2026",
    image: "Images/Partners/cdgbrands.png",
    logo: true,
    visual: "art-cdgbrands",
    summary: "A practical brand-building toolkit connecting positioning, identity, and a structured launch plan.",
    body: "CDGBrands helps founders shape their idea into a clear brand, then move from strategy and identity toward launch with guided frameworks and practical tools.",
    components: ["Brand positioning", "Visual identity", "Launch roadmap", "Guided frameworks"],
    focus: ["Brand strategy", "Identity", "Launch"],
    projectUrl: "https://cdgbrands.com",
    external: true,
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
  if (project.logo) artwork.classList.add("has-logo");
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
    if (project.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
    link.replaceChildren(document.createTextNode(project.external ? "Visit product site " : "Explore the project "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(arrow);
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
