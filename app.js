const gameSearch = document.querySelector("#game-search");
const games = document.querySelectorAll(".gallery-grid .list");
const searchStatus = document.querySelector("#search-status");
const isGalleryPage = document.querySelector(".gallery-grid") !== null;
const searchResults = document.querySelector("#game-search-results");
const gameCatalog = [
  {
    name: "Super Mario",
    platform: "Nintendo Switch",
    terms: "Nintendo Switch",
    href: "about%20this%20game.html",
  },
  {
    name: "Gran Turismo 7",
    platform: "PlayStation",
    terms: "PlayStation grantturismo",
    href: "about%20this%20game.html",
  },
  {
    name: "Halo Infinite",
    platform: "Xbox",
    terms: "Xbox",
    href: "about%20this%20game.html",
  },
  {
    name: "Rocket League",
    platform: "All platforms",
    terms: "ALL",
    href: "about%20this%20game.html?game=rocket-league",
  },
  {
    name: "Minecraft",
    platform: "All platforms",
    terms: "ALL",
    href: "about%20this%20game.html",
  },
  {
    name: "PUBG Battlegrounds",
    platform: "All platforms",
    terms: "ALL",
    href: "about%20this%20game.html",
  },
  {
    name: "Starfield",
    platform: "Trending games",
    terms: "",
    href: "about%20this%20game.html",
  },
  {
    name: "Mass Effect",
    platform: "Trending games",
    terms: "",
    href: "about%20this%20game.html",
  },
  {
    name: "The Outer Worlds",
    platform: "Trending games",
    terms: "",
    href: "about%20this%20game.html",
  },
  {
    name: "Featured game",
    platform: "Popular games",
    terms: "",
    href: "about%20this%20game.html",
  },
];

const filterGames = (query) => {
  const normalizedQuery = query.trim().toLowerCase();
  let visibleGames = 0;

  games.forEach((game) => {
    const matches = (game.dataset.gameName || game.textContent)
      .toLowerCase()
      .includes(normalizedQuery);
    game.hidden = !matches;

    if (matches) {
      visibleGames += 1;
    }
  });

  if (searchStatus && isGalleryPage) {
    searchStatus.hidden = visibleGames > 0;
  }
};

const showSearchResults = (query) => {
  const normalizedQuery = query.trim().toLowerCase();
  searchResults.replaceChildren();

  if (!normalizedQuery) {
    searchResults.hidden = true;
    gameSearch.setAttribute("aria-expanded", "false");
    return;
  }

  const matches = gameCatalog.filter((game) =>
    `${game.name} ${game.platform} ${game.terms}`.toLowerCase().includes(normalizedQuery),
  );

  if (matches.length === 0) {
    if (isGalleryPage) {
      searchResults.hidden = true;
      gameSearch.setAttribute("aria-expanded", "false");
      return;
    }

    const emptyMessage = document.createElement("span");
    emptyMessage.className = "search-results-empty";
    emptyMessage.textContent = "No games found.";
    searchResults.append(emptyMessage);
  } else {
    matches.forEach((game) => {
      const link = document.createElement("a");
      link.className = "search-result-link";
      link.href = game.href;
      link.setAttribute("role", "option");

      const name = document.createElement("span");
      name.className = "search-result-name";
      name.textContent = game.name;

      const platform = document.createElement("span");
      platform.className = "search-result-platform";
      platform.textContent = game.platform;

      link.append(name, platform);
      searchResults.append(link);
    });
  }

  searchResults.hidden = false;
  gameSearch.setAttribute("aria-expanded", "true");
};

const initialQuery = new URLSearchParams(window.location.search).get("search") || "";
if (initialQuery) {
  gameSearch.value = initialQuery;
  if (isGalleryPage) {
    filterGames(initialQuery);
  }
  showSearchResults(initialQuery);
}

gameSearch.addEventListener("input", () => {
  if (isGalleryPage) {
    filterGames(gameSearch.value);
  }
  showSearchResults(gameSearch.value);
});

gameSearch.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !searchResults.hidden) {
    searchResults.hidden = true;
    gameSearch.setAttribute("aria-expanded", "false");
  } else if (event.key === "Enter" && !isGalleryPage && gameSearch.value.trim()) {
    window.location.href = `Gallery.html?search=${encodeURIComponent(gameSearch.value.trim())}`;
  }
});

document.addEventListener("click", (event) => {
  if (
    !searchResults.hidden &&
    !searchResults.contains(event.target) &&
    !gameSearch.contains(event.target)
  ) {
    searchResults.hidden = true;
    gameSearch.setAttribute("aria-expanded", "false");
  }
});

  const accessibilityToggle = document.querySelector("#accessibility-toggle");
  const accessibilityMenu = document.querySelector("#accessibility-menu");
  const darkModeToggle = document.querySelector("#dark-mode-toggle");
  const darkModeStorageKey = "game-showcase-dark-mode";
  const isDarkMode = localStorage.getItem(darkModeStorageKey) === "true";

  document.body.classList.toggle("dark-mode", isDarkMode);
  darkModeToggle.checked = isDarkMode;

  accessibilityToggle.addEventListener("click", () => {
    const isExpanded = accessibilityToggle.getAttribute("aria-expanded") === "true";
    accessibilityToggle.setAttribute("aria-expanded", String(!isExpanded));
    accessibilityToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open accessibility options" : "Close accessibility options",
    );
    accessibilityMenu.hidden = isExpanded;
  });

  darkModeToggle.addEventListener("change", () => {
    const enabled = darkModeToggle.checked;
    document.body.classList.toggle("dark-mode", enabled);
    localStorage.setItem(darkModeStorageKey, String(enabled));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accessibilityMenu.hidden) {
      accessibilityMenu.hidden = true;
      accessibilityToggle.setAttribute("aria-expanded", "false");
      accessibilityToggle.setAttribute("aria-label", "Open accessibility options");
      accessibilityToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      !accessibilityMenu.hidden &&
      !accessibilityMenu.contains(event.target) &&
      !accessibilityToggle.contains(event.target)
    ) {
      accessibilityMenu.hidden = true;
      accessibilityToggle.setAttribute("aria-expanded", "false");
      accessibilityToggle.setAttribute("aria-label", "Open accessibility options");
    }
  });

  const gameCards = document.querySelector(".game-cards");
  const leftArrow = document.querySelector(".carousel-arrow-left");
  const rightArrow = document.querySelector(".carousel-arrow-right");

  const moveCards = (direction) => {
    if (!gameCards) return;

    const cards = Array.from(gameCards.children);
    if (direction > 0) {
      gameCards.append(cards[0]);
    } else {
      gameCards.prepend(cards[cards.length - 1]);
    }
  };

  leftArrow?.addEventListener("click", () => moveCards(-1));
  rightArrow?.addEventListener("click", () => moveCards(1));