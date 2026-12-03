// CINEORA — Catálogo de filmes

const movies = [
  {
    id: 1,
    title: "Além do Tempo",
    year: 2025,
    category: "Fantasia",
    rating: "9,1",
    symbol: "✦",
    tag: "DESTAQUE",
    bg: "linear-gradient(145deg,#24104f,#9861cf 52%,#f3b4e7)",
    glow: "#e4aaff",
    description: "Em um reino onde as horas estão desaparecendo, uma jovem viajante precisa descobrir o segredo de um relógio ancestral."
  },
  {
    id: 2,
    title: "A Última Coroa",
    year: 2024,
    category: "Aventura",
    rating: "8,8",
    symbol: "♛",
    tag: "AVENTURA",
    bg: "linear-gradient(145deg,#250b19,#9b243f 55%,#e9a54c)",
    glow: "#ffb04c",
    description: "Uma herdeira inesperada embarca em uma jornada para recuperar a história perdida de sua família."
  },
  {
    id: 3,
    title: "Mundos Paralelos",
    year: 2026,
    category: "Ficção científica",
    rating: "9,3",
    symbol: "✧",
    tag: "SCI-FI",
    bg: "linear-gradient(145deg,#061d3d,#087caa 55%,#79e3e4)",
    glow: "#3adfff",
    description: "Dois estudantes encontram uma passagem entre realidades e precisam impedir que os mundos se misturem."
  },
  {
    id: 4,
    title: "Entre Estrelas",
    year: 2025,
    category: "Romance",
    rating: "8,7",
    symbol: "☾",
    tag: "ROMANCE",
    bg: "linear-gradient(145deg,#48224e,#d77c9c 55%,#ffce9b)",
    glow: "#ffb7c8",
    description: "Durante um verão inesquecível, duas pessoas descobrem que os encontros mais improváveis podem mudar tudo."
  },
  {
    id: 5,
    title: "Cidade Infinita",
    year: 2026,
    category: "Ação",
    rating: "9,0",
    symbol: "⌁",
    tag: "AÇÃO",
    bg: "linear-gradient(145deg,#10143e,#5134a4 55%,#f05fc5)",
    glow: "#a75bff",
    description: "Em uma metrópole que nunca dorme, uma equipe precisa desvendar um mistério antes do amanhecer."
  },
  {
    id: 6,
    title: "Robô Amigo",
    year: 2024,
    category: "Animação",
    rating: "8,9",
    symbol: "◉",
    tag: "FAMÍLIA",
    bg: "linear-gradient(145deg,#07304c,#12a7c9 55%,#b4f4e9)",
    glow: "#64eaff",
    description: "Um pequeno robô perdido encontra uma família e aprende que amizade não depende de ser igual."
  },
  {
    id: 7,
    title: "Dragões do Céu",
    year: 2025,
    category: "Fantasia",
    rating: "9,2",
    symbol: "♨",
    tag: "FANTASIA",
    bg: "linear-gradient(145deg,#4a1b18,#d45a31 55%,#ffc06d)",
    glow: "#ff9b43",
    description: "Uma aprendiz de guardiã faz amizade com uma criatura lendária e parte para proteger seu povo."
  },
  {
    id: 8,
    title: "O Portal Secreto",
    year: 2023,
    category: "Aventura",
    rating: "8,5",
    symbol: "◇",
    tag: "MISTÉRIO",
    bg: "linear-gradient(145deg,#071b2a,#24516a 55%,#b8c4c7)",
    glow: "#b5f0ff",
    description: "Uma porta escondida em uma floresta revela pistas sobre um lugar que não aparece em nenhum mapa."
  },
  {
    id: 9,
    title: "O Mistério da Floresta",
    year: 2025,
    category: "Aventura",
    rating: "8,6",
    symbol: "♧",
    tag: "MISTÉRIO",
    bg: "linear-gradient(145deg,#101d36,#456c85 55%,#b1c6bd)",
    glow: "#83b5d4",
    description: "Quatro amigos investigam acontecimentos estranhos em uma floresta cheia de histórias."
  },
  {
    id: 10,
    title: "Segredos do Passado",
    year: 2024,
    category: "Romance",
    rating: "8,4",
    symbol: "❋",
    tag: "DRAMA",
    bg: "linear-gradient(145deg,#39132b,#a53f61 55%,#ed9e9b)",
    glow: "#f18aa7",
    description: "Uma carta antiga faz uma jovem revisitar lembranças e descobrir verdades sobre sua família."
  },
  {
    id: 11,
    title: "Nova Era",
    year: 2026,
    category: "Ficção científica",
    rating: "9,0",
    symbol: "✺",
    tag: "SCI-FI",
    bg: "linear-gradient(145deg,#20104e,#843ed0 55%,#ff76d1)",
    glow: "#d18aff",
    description: "No futuro, uma equipe de exploradores recebe um sinal vindo de uma região desconhecida do espaço."
  },
  {
    id: 12,
    title: "Geração Futura",
    year: 2025,
    category: "Ação",
    rating: "8,7",
    symbol: "⬡",
    tag: "AÇÃO",
    bg: "linear-gradient(145deg,#092b45,#2475a4 55%,#9cc9e8)",
    glow: "#70caff",
    description: "Jovens inventores usam suas habilidades para proteger a cidade de uma ameaça tecnológica."
  },
  {
    id: 13,
    title: "A Coroa Real",
    year: 2023,
    category: "Fantasia",
    rating: "8,8",
    symbol: "♕",
    tag: "ÉPICO",
    bg: "linear-gradient(145deg,#32120e,#a34c2e 55%,#e5b86b)",
    glow: "#ffc66b",
    description: "Uma antiga profecia coloca uma família real diante de uma escolha que mudará o reino."
  },
  {
    id: 14,
    title: "Grandes Planos",
    year: 2024,
    category: "Comédia",
    rating: "8,2",
    symbol: "✧",
    tag: "COMÉDIA",
    bg: "linear-gradient(145deg,#30234d,#bd718d 55%,#f2c2a0)",
    glow: "#ffb6d0",
    description: "Três amigos criam um plano ambicioso para realizar seus sonhos — com resultados inesperados."
  },
  {
    id: 15,
    title: "O Último Segredo",
    year: 2026,
    category: "Ação",
    rating: "9,1",
    symbol: "◈",
    tag: "SUSPENSE",
    bg: "linear-gradient(145deg,#031c3a,#075c9c 55%,#4ec8f1)",
    glow: "#38baff",
    description: "Uma investigadora segue pistas que revelam uma conspiração escondida há muitos anos."
  },
  {
    id: 16,
    title: "Verão Eterno",
    year: 2025,
    category: "Romance",
    rating: "8,6",
    symbol: "☼",
    tag: "ROMANCE",
    bg: "linear-gradient(145deg,#5c2354,#ed729d 55%,#ffcf86)",
    glow: "#ffb4b5",
    description: "Um grupo de amigos passa as férias em uma ilha e vive um verão que ficará para sempre na memória."
  }
];

// ELEMENTOS DO HTML

const movieGrid = document.querySelector("#movieGrid");
const favoritesGrid = document.querySelector("#favoritesGrid");
const searchInput = document.querySelector("#searchInput");
const clearSearch = document.querySelector("#clearSearch");
const resultCount = document.querySelector("#resultCount");
const emptyState = document.querySelector("#emptyState");
const favoritesSection = document.querySelector("#favoritesSection");
const favoritesEmpty = document.querySelector("#favoritesEmpty");
const favoriteCount = document.querySelector("#favoriteCount");
const dialog = document.querySelector("#movieDialog");

let activeCategory = "Todos";
let favorites = [];
let showingFavorites = false;

// CRIAR OS CARDS DOS FILMES

function createCard(movie) {
  const isFavorite = favorites.includes(movie.id);

  const article = document.createElement("article");

  article.className = "movie-card";
  article.tabIndex = 0;

  article.setAttribute(
    "aria-label",
    `${movie.title}, ${movie.category}, ${movie.year}. Abrir detalhes.`
  );

  article.innerHTML = `
    <div class="poster"
      style="--poster-bg:${movie.bg};--glow:${movie.glow}"
      data-symbol="${movie.symbol}">

      <div class="poster-top">
        <span>CINEORA</span>
        <span class="poster-tag">${movie.tag}</span>
      </div>

      <div class="poster-title">${movie.title}</div>
    </div>

    <div class="card-info">
      <span class="card-title">${movie.title}</span>
      <span class="card-year">${movie.year}</span>
    </div>

    <div class="card-actions">
      <button class="icon-btn ${isFavorite ? "favorited" : ""}"
        type="button"
        aria-label="${isFavorite ? "Remover" : "Adicionar"} ${movie.title} aos favoritos">
        ${isFavorite ? "♥" : "♡"}
      </button>
    </div>
  `;

  article.addEventListener("click", () => openDetails(movie));

  article.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      if (event.target === article) {
        event.preventDefault();
        openDetails(movie);
      }
    }
  });

  article.querySelector(".icon-btn").addEventListener("click", event => {
    event.stopPropagation();
    toggleFavorite(movie.id);
  });

  return article;
}

// PESQUISA E FILTROS

function filteredMovies() {
  const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");

  return movies.filter(movie => {
    const matchesName = movie.title.toLocaleLowerCase("pt-BR").includes(term);

    const matchesCategory =
      activeCategory === "Todos" || movie.category === activeCategory;

    return matchesName && matchesCategory;
  });
}

// MOSTRAR OS FILMES NA TELA

function renderMovies() {
  const filtered = filteredMovies();

  movieGrid.replaceChildren(...filtered.map(createCard));

  resultCount.textContent =
    `${filtered.length} ${filtered.length === 1 ? "filme encontrado" : "filmes encontrados"}`;

  emptyState.hidden = filtered.length !== 0;

  clearSearch.hidden = searchInput.value.length === 0;

  renderFavorites();
}

// MOSTRAR FAVORITOS

function renderFavorites() {
  const saved = movies.filter(movie => favorites.includes(movie.id));

  favoritesGrid.replaceChildren(...saved.map(createCard));

  favoritesEmpty.hidden = saved.length !== 0;

  favoriteCount.textContent = favorites.length;
}

// ADICIONAR E REMOVER FAVORITOS

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id];

  renderMovies();
}

// ABRIR DETALHES DOS FILMES

function openDetails(movie) {
  document.querySelector("#dialogTitle").textContent = movie.title;

  document.querySelector("#dialogCategory").textContent =
    movie.category.toUpperCase();

  document.querySelector("#dialogMeta").textContent =
    `${movie.year} • ★ ${movie.rating} • ${movie.category}`;

  document.querySelector("#dialogDescription").textContent =
    movie.description;

  const art = document.querySelector("#dialogArt");

  art.style.setProperty("--poster-bg", movie.bg);
  art.style.setProperty("--glow", movie.glow);
  art.dataset.symbol = movie.symbol;

  const favoriteButton = document.querySelector("#dialogFavorite");

  favoriteButton.textContent = favorites.includes(movie.id)
    ? "♥ Remover da minha lista"
    : "♡ Adicionar à minha lista";

  favoriteButton.onclick = () => {
    toggleFavorite(movie.id);

    favoriteButton.textContent = favorites.includes(movie.id)
      ? "♥ Remover da minha lista"
      : "♡ Adicionar à minha lista";
  };

  dialog.showModal();
}

// FILTRO POR CATEGORIA

document.querySelector("#categoryFilters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("selected", chip === button);
  });

  renderMovies();
});

// PESQUISA EM TEMPO REAL

searchInput.addEventListener("input", renderMovies);

document.querySelector("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
});

// LIMPAR PESQUISA

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  renderMovies();
  searchInput.focus();
});

// LIMPAR FILTROS

document.querySelector("#resetFilters").addEventListener("click", () => {
  searchInput.value = "";

  activeCategory = "Todos";

  document.querySelectorAll(".chip").forEach(chip => {
    chip.classList.toggle("selected", chip.dataset.category === "Todos");
  });

  renderMovies();
});

// MOSTRAR MINHA LISTA

document.querySelector("#showFavorites").addEventListener("click", () => {
  showingFavorites = !showingFavorites;

  favoritesSection.hidden = !showingFavorites;

  if (showingFavorites) {
    favoritesSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

// FECHAR JANELA DE DETALHES

document.querySelector("#closeDialog").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", event => {
  if (event.target === dialog) {
    dialog.close();
  }
});

// BOTÃO DO BANNER PRINCIPAL

document.querySelector("#heroWatch").addEventListener("click", () => {
  openDetails({
    id: 100,
    title: "O Reino Encantado",
    year: 2026,
    category: "Fantasia",
    rating: "9,2",
    symbol: "✦",
    bg: "linear-gradient(145deg,#17113d,#6945a8 55%,#f4c6ff)",
    glow: "#e8b5ff",
    description: "Quando a última estrela desaparecer, uma jovem precisará encontrar a magia que ainda existe no mundo."
  });
});

document.querySelector("#heroInfo").addEventListener("click", () => {
  document.querySelector("#heroWatch").click();
});

// MENU PARA CELULAR

const mobileMenu = document.querySelector("#mobileMenu");

mobileMenu.addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");

  const isOpen = nav.classList.toggle("open");

  mobileMenu.setAttribute("aria-expanded", String(isOpen));

  mobileMenu.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");

    mobileMenu.setAttribute("aria-expanded", "false");

    mobileMenu.textContent = "☰";
  });
});

// INICIAR O CATÁLOGO

renderMovies();