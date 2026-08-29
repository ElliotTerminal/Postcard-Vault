const postcards = [
  {
    id: "postcard-001",
    title: "Postcard to Home Minister Amit Shah",
    recipient: "Amit Shah",
    date: "August 2026",
    description: "Postcard to Home Minister Amit Shah requesting to accept incompetence and a public apology.",
    status: "POSTED",
    front: "assets/postcards/postcard-001-front.png",
    back: "assets/postcards/postcard-001-back.png"
  },
  {
    id: "postcard-002",
    title: "Postcard to Smt. Ratna Debnath, AC111 of WB",
    recipient: "Ratna Debnath",
    date: "August 2026",
    description: "Postcard to AC111, WB, Ratna Debnath wishing her get well soon.",
    status: "POSTED",
    front: "assets/postcards/postcard-002-front.jpg",
    back: "assets/postcards/postcard-002-back.jpg"
  },
  {
    id: "postcard-003",
    title: "Empty",
    recipient: "Empty",
    date: "Empty",
    description: "Empty.",
    status: "Empty",
    front: "assets/postcards/postcard-002-front.jpg",
    back: "assets/postcards/postcard-002-back.jpg"
  },
  {
    id: "postcard-004",
    title: "Empty",
    recipient: "Empty",
    date: "Empty",
    description: "Empty.",
    status: "Empty",
    front: "assets/postcards/postcard-002-front.jpg",
    back: "assets/postcards/postcard-002-back.jpg"
  }
];

const themeKey = "archive-theme";
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function renderPostcards() {
  const list = $("#postcard-list");
  if (!list) return;

  list.innerHTML = postcards
    .map(
      (postcard, index) => `
        <button type="button" class="game-card" data-index="${index}" aria-label="Open ${escapeHtml(postcard.title)} details">
          <span class="game-card__thumb" aria-hidden="true">
            <span class="game-card__banner-wrap">
              <img class="game-card__banner" src="${postcard.front}" alt="${escapeHtml(postcard.title)} front view" loading="lazy" />
            </span>
            <span class="game-card__quick-preview">
              <span class="game-card__quick-preview-title">${escapeHtml(postcard.title)}</span>
              <span class="game-card__quick-preview-text">${escapeHtml(postcard.recipient)} · ${escapeHtml(postcard.date)}</span>
              <span class="game-card__quick-preview-cta">Click to open details</span>
            </span>
          </span>
          <span class="game-card__name">${escapeHtml(postcard.title)}</span>
        </button>
      `
    )
    .join("");

  $$(".game-card").forEach((card) => {
    card.addEventListener("click", () => openDetail(Number(card.dataset.index)));
  });
}

function openDetail(index) {
  const postcard = postcards[index];
  if (!postcard) return;

  const detailPanel = $("#detail-panel");
  const overlay = $("#overlay");
  const detailTitle = $("#detail-title");
  const detailMeta = $("#detail-meta");
  const detailContent = $("#detail-content");
  const detailMedia = $("#detail-media");

  detailTitle.textContent = postcard.title;

  detailMeta.innerHTML = `
    <div class="detail-meta-item">
      <span class="detail-meta-label">To</span>
      <span class="detail-meta-value">${escapeHtml(postcard.recipient)}</span>
    </div>
    <div class="detail-meta-item">
      <span class="detail-meta-label">Date</span>
      <span class="detail-meta-value">${escapeHtml(postcard.date)}</span>
    </div>
    <div class="detail-meta-item">
      <span class="detail-meta-label">Status</span>
      <span class="detail-meta-value">${escapeHtml(postcard.status)}</span>
    </div>
    <div class="detail-meta-item">
      <span class="detail-meta-label">ID</span>
      <span class="detail-meta-value">${escapeHtml(postcard.id)}</span>
    </div>
  `;

  detailContent.innerHTML = `<p><strong>${escapeHtml(postcard.description)}</strong></p>`;

  detailMedia.innerHTML = `
    <button id="flipCard" class="flip-stage" type="button" aria-label="Flip postcard" aria-pressed="false">
      <span class="flip-inner">
        <span class="postcard-face postcard-front">
          <img src="${postcard.front}" alt="${escapeHtml(postcard.title)} front side" />
        </span>
        <span class="postcard-face postcard-back">
          <img src="${postcard.back}" alt="${escapeHtml(postcard.title)} back side" />
        </span>
      </span>
    </button>
    <p class="flip-hint">Click to flip</p>
  `;

  const flipCard = $("#flipCard");
  if (flipCard) {
    flipCard.addEventListener("click", () => {
      const flipped = flipCard.classList.toggle("flipped");
      flipCard.setAttribute("aria-pressed", String(flipped));
    });
  }

  detailPanel.hidden = false;
  overlay.hidden = false;
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  const closeButton = $("#detail-close");
  if (closeButton) closeButton.focus();
}

function closeDetail() {
  const detailPanel = $("#detail-panel");
  const overlay = $("#overlay");
  if (detailPanel) detailPanel.hidden = true;
  if (overlay) {
    overlay.hidden = true;
    overlay.setAttribute("aria-hidden", "true");
  }
  document.body.style.overflow = "";
}

function setTheme(theme) {
  const nextTheme = theme === "light" ? "light" : "dark";
  document.body.dataset.theme = nextTheme;
  localStorage.setItem(themeKey, nextTheme);
  const toggle = $("#themeToggle");
  if (!toggle) return;
  toggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
  toggle.querySelector(".theme-icon").textContent = nextTheme === "dark" ? "☀" : "☾";
}

function initTheme() {
  const saved = localStorage.getItem(themeKey);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  setTheme(initial);

  const toggle = $("#themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = document.body.dataset.theme === "light" ? "light" : "dark";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }
}

function bindDetailEvents() {
  const overlay = $("#overlay");
  const closeButton = $("#detail-close");

  if (overlay) {
    overlay.addEventListener("click", closeDetail);
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeDetail);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const detailPanel = $("#detail-panel");
      if (detailPanel && !detailPanel.hidden) {
        closeDetail();
      }
    }
  });
}

function init() {
  renderPostcards();
  initTheme();
  bindDetailEvents();
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
}

init();
