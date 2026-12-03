// CATÁLOGO DE FILMES DISNEY E PIXAR

const movies = [
  {
    id: 1, title: "Moana", year: 2016,
    category: "Animação", rating: "8.0",
    symbol: "🌊", tag: "DISNEY",
    bg: "linear-gradient(145deg,#07516b,#16a6b2)",
    glow: "#65e8e0",
    description: "Uma jovem navegadora parte pelo oceano em uma missão para salvar seu povo e descobrir seu próprio destino.",
    poster: "https://image.tmdb.org/t/p/w500/4JeejGugonLovaghy5Rj8Z8tFQ4.jpg"
  },
  {
    id: 2, title: "Frozen", year: 2013,
    category: "Fantasia", rating: "8.0",
    symbol: "❄️", tag: "DISNEY",
    bg: "linear-gradient(145deg,#2869a5,#b8eaff)",
    glow: "#b8eaff",
    description: "Anna embarca em uma jornada para encontrar sua irmã Elsa e salvar o reino de Arendelle.",
    poster: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"
  },
  {
    id: 3, title: "Encanto", year: 2021,
    category: "Fantasia", rating: "7.2",
    symbol: "🦋", tag: "DISNEY",
    bg: "linear-gradient(145deg,#7938a5,#e9a83c)",
    glow: "#e9a83c",
    description: "A família Madrigal vive em uma casa mágica, onde cada integrante possui um dom especial.",
    poster: "https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8NOTSSs9-8t.jpg"
  },
  {
    id: 4, title: "O Rei Leão", year: 1994,
    category: "Aventura", rating: "8.5",
    symbol: "🦁", tag: "DISNEY",
    bg: "linear-gradient(145deg,#a64e18,#e6b34d)",
    glow: "#e6b34d",
    description: "Simba precisa enfrentar desafios e descobrir seu lugar no ciclo da vida.",
    poster: "https://image.tmdb.org/t/p/w500/dzBtMocZuJbjLOXvrl4zGYigDzh.jpg"
  },
  {
    id: 5, title: "Zootopia", year: 2016,
    category: "Animação", rating: "8.0",
    symbol: "🐰", tag: "DISNEY",
    bg: "linear-gradient(145deg,#287c63,#83c5a2)",
    glow: "#83c5a2",
    description: "Judy Hopps realiza seu sonho de ser policial e investiga um mistério na cidade de Zootopia.",
    poster: "https://image.tmdb.org/t/p/w500/hlK0e0wAQ3VLuJcsfIYPvb4JVud.jpg"
  },
  {
    id: 6, title: "Toy Story", year: 1995,
    category: "Animação", rating: "8.3",
    symbol: "🤠", tag: "PIXAR",
    bg: "linear-gradient(145deg,#2462a5,#e6b94b)",
    glow: "#e6b94b",
    description: "Woody e Buzz Lightyear descobrem que a amizade pode surgir até entre grandes rivais.",
    poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"
  },
  {
    id: 7, title: "Procurando Nemo", year: 2003,
    category: "Aventura", rating: "8.2",
    symbol: "🐠", tag: "PIXAR",
    bg: "linear-gradient(145deg,#0876ad,#f18b36)",
    glow: "#f18b36",
    description: "Marlin atravessa o oceano para encontrar seu filho Nemo, contando com a ajuda de Dory.",
    poster: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"
  },
  {
    id: 8, title: "Divertida Mente", year: 2015,
    category: "Animação", rating: "8.1",
    symbol: "🧠", tag: "PIXAR",
    bg: "linear-gradient(145deg,#5842ad,#e9a64b)",
    glow: "#e9a64b",
    description: "Alegria, Tristeza e as outras emoções tentam ajudar Riley durante uma fase de mudanças.",
    poster: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"
  },
  {
    id: 9, title: "Ratatouille", year: 2007,
    category: "Comédia", rating: "8.1",
    symbol: "🐀", tag: "PIXAR",
    bg: "linear-gradient(145deg,#9c3e30,#e6a04b)",
    glow: "#e6a04b",
    description: "Remy é um ratinho apaixonado por culinária que sonha em se tornar um grande chef.",
    poster: "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamNs8tJ2aO0aG.jpg"
  },
  {
    id: 10, title: "Viva: A Vida é uma Festa", year: 2017,
    category: "Fantasia", rating: "8.4",
    symbol: "🎸", tag: "PIXAR",
    bg: "linear-gradient(145deg,#7c286f,#e6a43e)",
    glow: "#e6a43e",
    description: "Miguel embarca em uma aventura no mundo dos mortos enquanto busca conhecer sua história familiar.",
    poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"
  },
  {
    id: 11, title: "A Pequena Sereia", year: 1989,
    category: "Fantasia", rating: "7.6",
    symbol: "🧜‍♀️", tag: "DISNEY",
    bg: "linear-gradient(145deg,#087e91,#b84c9c)",
    glow: "#b84c9c",
    description: "Ariel é uma sereia curiosa que sonha em conhecer o mundo dos humanos.",
    poster: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg"
  },
  {
    id: 12, title: "Aladdin", year: 1992,
    category: "Aventura", rating: "8.0",
    symbol: "🕌", tag: "DISNEY",
    bg: "linear-gradient(145deg,#244a91,#d49b36)",
    glow: "#d49b36",
    description: "Aladdin encontra uma lâmpada mágica e conhece um gênio capaz de realizar desejos.",
    poster: "https://image.tmdb.org/t/p/w500/3iYQTLGoy7QnjcUYRJy4YrAgGvp.jpg"
  },
  {
    id: 13, title: "Mulan", year: 1998,
    category: "Aventura", rating: "7.7",
    symbol: "🌸", tag: "DISNEY",
    bg: "linear-gradient(145deg,#8e293c,#d9a34a)",
    glow: "#d9a34a",
    description: "Mulan embarca em uma jornada de coragem para proteger sua família.",
    poster: "https://image.tmdb.org/t/p/w500/5TYgKxYhnhRNNwqnRAKHkgfqi2G.jpg"
  },
  {
    id: 14, title: "Valente", year: 2012,
    category: "Aventura", rating: "7.1",
    symbol: "🏹", tag: "PIXAR",
    bg: "linear-gradient(145deg,#315b35,#a9a34e)",
    glow: "#a9a34e",
    description: "A princesa Merida desafia tradições e tenta mudar seu próprio destino.",
    poster: "https://image.tmdb.org/t/p/w500/1XAuDtMWpL0sYSFK0R6EZate2Ux.jpg"
  },
  {
    id: 15, title: "Up: Altas Aventuras", year: 2009,
    category: "Aventura", rating: "8.3",
    symbol: "🎈", tag: "PIXAR",
    bg: "linear-gradient(145deg,#397bb1,#e5a94d)",
    glow: "#e5a94d",
    description: "Carl realiza uma viagem extraordinária com sua casa levantada por milhares de balões.",
    poster: "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXA0r7HNfwK0G1.jpg"
  },
  {
    id: 16, title: "Os Incríveis", year: 2004,
    category: "Ação", rating: "8.0",
    symbol: "🦸", tag: "PIXAR",
    bg: "linear-gradient(145deg,#a92828,#e7a43d)",
    glow: "#e7a43d",
    description: "Uma família de super-heróis precisa trabalhar em equipe para enfrentar uma nova ameaça.",
    poster: "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg"
  },
  {
    id: 17, title: "Luca", year: 2021,
    category: "Aventura", rating: "7.4",
    symbol: "🐟", tag: "PIXAR",
    bg: "linear-gradient(145deg,#147c91,#e4b34e)",
    glow: "#e4b34e",
    description: "Dois amigos vivem um verão inesquecível na Riviera Italiana.",
    poster: "https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg"
  },
  {
    id: 18, title: "Elementos", year: 2023,
    category: "Romance", rating: "7.0",
    symbol: "🔥", tag: "PIXAR",
    bg: "linear-gradient(145deg,#b94b37,#e69c4d)",
    glow: "#e69c4d",
    description: "Faísca e Gota descobrem que elementos muito diferentes podem encontrar pontos em comum.",
    poster: "https://image.tmdb.org/t/p/w500/6oH378KUfCEitzJkm07r97L0RsZ.jpg"
  }
];

// ELEMENTOS DO HTML

const movieGrid = document.getElementById("movieGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");
const filterList = document.getElementById("filterList");
const movieCount = document.getElementById("movieCount");
const emptyMessage = document.getElementById("emptyMessage");
const favoritesEmpty = document.getElementById("favoritesEmpty");

const movieDialog = document.getElementById("movieDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogSymbol = document.getElementById("dialogSymbol");
const dialogTag = document.getElementById("dialogTag");
const dialogMeta = document.getElementById("dialogMeta");
const dialogDescription = document.getElementById("dialogDescription");
const dialogArt = document.getElementById("dialogArt");
const dialogFavorite = document.getElementById("dialogFavorite");

let selectedCategory = "Todos";
let searchTerm = "";
let favorites = [];
let currentMovie = null;

// CRIAÇÃO DOS CARDS COM CAPAS

function createCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const isFavorite = favorites.includes(movie.id);

  card.innerHTML = `
    <div class="poster" style="
      --poster-bg: ${movie.bg};
      --poster-glow: ${movie.glow};
    ">
      <img
        class="poster-image"
        src="${movie.poster}"
        alt="Capa do filme ${movie.title}"
        loading="lazy"
      >

      <span class="poster-brand">${movie.tag}</span>
      <span class="poster-symbol" aria-hidden="true">${movie.symbol}</span>
      <span class="poster-title">${movie.title}</span>

      <button
        class="favorite-button ${isFavorite ? "is-favorite" : ""}"
        type="button"
        aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
        aria-pressed="${isFavorite}"
      >${isFavorite ? "♥" : "♡"}</button>
    </div>

    <div class="movie-info">
      <h3 class="movie-title">${movie.title}</h3>
      <div class="movie-subtitle">
        <span>${movie.year}</span>
        <span class="movie-category">${movie.category}</span>
      </div>
    </div>
  `;

  const poster = card.querySelector(".poster");
  const posterImage = card.querySelector(".poster-image");

  posterImage.addEventListener("load", () => {
    poster.classList.add("has-image");
  });

  posterImage.addEventListener("error", () => {
    posterImage.remove();
  });

  card.addEventListener("click", () => openDetails(movie));

  const favoriteButton = card.querySelector(".favorite-button");

  favoriteButton.addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavorite(movie.id);
  });

  return card;
}

// MOSTRAR FILMES

function renderMovies() {
  const filteredMovies = movies.filter((movie) => {
    const matchesCategory =
      selectedCategory === "Todos" ||
      movie.category === selectedCategory;

    const matchesSearch =
      movie.title.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  movieGrid.innerHTML = "";

  filteredMovies.forEach((movie) => {
    movieGrid.appendChild(createCard(movie));
  });

  movieCount.textContent =
    `${filteredMovies.length} ${filteredMovies.length === 1 ? "filme" : "filmes"}`;

  emptyMessage.hidden = filteredMovies.length !== 0;
}

// MOSTRAR FAVORITOS

function renderFavorites() {
  favoritesGrid.innerHTML = "";

  const favoriteMovies = movies.filter((movie) =>
    favorites.includes(movie.id)
  );

  favoriteMovies.forEach((movie) => {
    favoritesGrid.appendChild(createCard(movie));
  });

  favoritesEmpty.hidden = favoriteMovies.length !== 0;
}

// ADICIONAR OU REMOVER FAVORITOS

function toggleFavorite(movieId) {
  if (favorites.includes(movieId)) {
    favorites = favorites.filter((id) => id !== movieId);
  } else {
    favorites.push(movieId);
  }

  renderMovies();
  renderFavorites();

  if (currentMovie && currentMovie.id === movieId) {
    updateDialogFavorite();
  }
}

// FILTROS DE CATEGORIA

filterList.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-chip");

  if (!button) return;

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.remove("active");
  });

  button.classList.add("active");
  selectedCategory = button.dataset.category;

  renderMovies();
});

// PESQUISA

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value.trim().toLowerCase();
  renderMovies();
});

// ABRIR DETALHES

function openDetails(movie) {
  currentMovie = movie;

  dialogTitle.textContent = movie.title;
  dialogSymbol.textContent = movie.symbol;
  dialogTag.textContent = movie.tag;
  dialogMeta.textContent =
    `${movie.year} • ${movie.category} • ★ ${movie.rating}`;

  dialogDescription.textContent = movie.description;
  dialogArt.style.setProperty("--dialog-bg", movie.bg);

  updateDialogFavorite();

  movieDialog.showModal();
}

// ATUALIZAR BOTÃO DE FAVORITOS

function updateDialogFavorite() {
  if (!currentMovie) return;

  const isFavorite = favorites.includes(currentMovie.id);

  dialogFavorite.textContent = isFavorite
    ? "♥ Remover da minha lista"
    : "＋ Adicionar à minha lista";
}

// BOTÃO DE FAVORITOS DA JANELA

dialogFavorite.addEventListener("click", () => {
  if (!currentMovie) return;

  toggleFavorite(currentMovie.id);
});

// FECHAR JANELA

document.getElementById("dialogClose").addEventListener("click", () => {
  movieDialog.close();
});

movieDialog.addEventListener("click", (event) => {
  if (event.target === movieDialog) {
    movieDialog.close();
  }
});

// BOTÕES DO BANNER

const featuredMovie = movies.find((movie) => movie.id === 1);

document.getElementById("heroWatch").addEventListener("click", () => {
  openDetails(featuredMovie);
});

document.getElementById("heroInfo").addEventListener("click", () => {
  openDetails(featuredMovie);
});

// MENU PARA CELULAR

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// NAVEGAÇÃO ATIVA

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});

// INICIAR SITE

renderMovies();
renderFavorites();