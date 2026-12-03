// CINEORA — Catálogo de filmes
const movies = [
  {
    id: 1, title: "Moana", year: 2016,
    category: "Animação", rating: "8.0",
    symbol: "🌊", tag: "Disney",
    bg: "linear-gradient(145deg,#087e9b,#45c5c9)",
    glow: "#45c5c9",
    description: "Uma jovem navegadora parte em uma aventura pelo oceano."
  },
  {
    id: 2, title: "Frozen", year: 2013,
    category: "Fantasia", rating: "8.0",
    symbol: "❄️", tag: "Disney",
    bg: "linear-gradient(145deg,#3978b9,#b8eaff)",
    glow: "#b8eaff",
    description: "Duas irmãs vivem uma aventura em um reino congelado."
  },
  {
    id: 3, title: "Encanto", year: 2021,
    category: "Fantasia", rating: "7.2",
    symbol: "🦋", tag: "Disney",
    bg: "linear-gradient(145deg,#7938a5,#e9a83c)",
    glow: "#e9a83c",
    description: "Uma família extraordinária vive em uma casa mágica."
  },
  {
    id: 4, title: "O Rei Leão", year: 1994,
    category: "Aventura", rating: "8.5",
    symbol: "🦁", tag: "Disney",
    bg: "linear-gradient(145deg,#a64e18,#e6b34d)",
    glow: "#e6b34d",
    description: "Simba aprende sobre coragem e responsabilidade."
  },
  {
    id: 5, title: "Zootopia", year: 2016,
    category: "Animação", rating: "8.0",
    symbol: "🐰", tag: "Disney",
    bg: "linear-gradient(145deg,#287c63,#83c5a2)",
    glow: "#83c5a2",
    description: "Uma coelha policial enfrenta desafios em uma grande cidade."
  },
  {
    id: 6, title: "Toy Story", year: 1995,
    category: "Animação", rating: "8.3",
    symbol: "🤠", tag: "Pixar",
    bg: "linear-gradient(145deg,#2462a5,#e6b94b)",
    glow: "#e6b94b",
    description: "Brinquedos vivem aventuras quando ninguém está olhando."
  },
  {
    id: 7, title: "Procurando Nemo", year: 2003,
    category: "Aventura", rating: "8.2",
    symbol: "🐠", tag: "Pixar",
    bg: "linear-gradient(145deg,#0876ad,#f18b36)",
    glow: "#f18b36",
    description: "Um peixe-palhaço atravessa o oceano procurando seu filho."
  },
  {
    id: 8, title: "Divertida Mente", year: 2015,
    category: "Animação", rating: "8.1",
    symbol: "🧠", tag: "Pixar",
    bg: "linear-gradient(145deg,#5842ad,#e9a64b)",
    glow: "#e9a64b",
    description: "As emoções de uma garota vivem grandes mudanças."
  },
  {
    id: 9, title: "Ratatouille", year: 2007,
    category: "Comédia", rating: "8.1",
    symbol: "🐀", tag: "Pixar",
    bg: "linear-gradient(145deg,#9c3e30,#e6a04b)",
    glow: "#e6a04b",
    description: "Um ratinho sonha em se tornar um grande chef."
  },
  {
    id: 10, title: "Viva: A Vida é uma Festa", year: 2017,
    category: "Fantasia", rating: "8.4",
    symbol: "🎸", tag: "Pixar",
    bg: "linear-gradient(145deg,#7c286f,#e6a43e)",
    glow: "#e6a43e",
    description: "Miguel embarca em uma jornada pelo mundo dos antepassados."
  },
  {
    id: 11, title: "A Pequena Sereia", year: 1989,
    category: "Fantasia", rating: "7.6",
    symbol: "🧜‍♀️", tag: "Disney",
    bg: "linear-gradient(145deg,#087e91,#b84c9c)",
    glow: "#b84c9c",
    description: "Ariel sonha em conhecer o mundo dos humanos."
  },
  {
    id: 12, title: "Aladdin", year: 1992,
    category: "Aventura", rating: "8.0",
    symbol: "🕌", tag: "Disney",
    bg: "linear-gradient(145deg,#244a91,#d49b36)",
    glow: "#d49b36",
    description: "Um jovem encontra uma lâmpada mágica e um gênio."
  },
  {
    id: 13, title: "Mulan", year: 1998,
    category: "Aventura", rating: "7.7",
    symbol: "⚔️", tag: "Disney",
    bg: "linear-gradient(145deg,#8e293c,#d9a34a)",
    glow: "#d9a34a",
    description: "Mulan embarca em uma jornada para proteger sua família."
  },
  {
    id: 14, title: "Valente", year: 2012,
    category: "Aventura", rating: "7.1",
    symbol: "🏹", tag: "Pixar",
    bg: "linear-gradient(145deg,#315b35,#a9a34e)",
    glow: "#a9a34e",
    description: "Merida busca mudar seu destino e salvar sua família."
  },
  {
    id: 15, title: "Up: Altas Aventuras", year: 2009,
    category: "Aventura", rating: "8.3",
    symbol: "🎈", tag: "Pixar",
    bg: "linear-gradient(145deg,#397bb1,#e5a94d)",
    glow: "#e5a94d",
    description: "Carl realiza uma viagem extraordinária com sua casa."
  },
  {
    id: 16, title: "Os Incríveis", year: 2004,
    category: "Ação", rating: "8.0",
    symbol: "🦸", tag: "Pixar",
    bg: "linear-gradient(145deg,#a92828,#e7a43d)",
    glow: "#e7a43d",
    description: "Uma família de super-heróis precisa salvar o mundo."
  },
  {
    id: 17, title: "Luca", year: 2021,
    category: "Aventura", rating: "7.4",
    symbol: "🌊", tag: "Pixar",
    bg: "linear-gradient(145deg,#147c91,#e4b34e)",
    glow: "#e4b34e",
    description: "Dois amigos vivem um verão inesquecível na Itália."
  },
  {
    id: 18, title: "Elementos", year: 2023,
    category: "Romance", rating: "7.0",
    symbol: "🔥", tag: "Pixar",
    bg: "linear-gradient(145deg,#b94b37,#e69c4d)",
    glow: "#e69c4d",
    description: "Dois elementos muito diferentes descobrem uma conexão especial."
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
    openDetails({
  id: 100,
  title: "Moana",
  year: 2016,
  category: "Animação",
  rating: "9,2",
  symbol: "🌊",
  bg: "linear-gradient(145deg,#073b58,#12a7c9,#b4f4e9)",
  glow: "#64eaff",
  description: "Uma jovem aventureira atravessa o oceano ao lado de Maui para salvar seu povo e descobrir seu próprio destino."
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