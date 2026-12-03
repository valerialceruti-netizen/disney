/* ========================================
   CINEORA — CATÁLOGO DE FILMES
======================================== */

const movies = [
    {
        id: 1,
        title: "Moana",
        year: 2016,
        category: "Animação",
        studio: "Disney",
        symbol: "🌊",
        poster: "https://artofthemovies.co.uk/cdn/shop/files/IMG_0403-1_47361b2e-424f-436d-8b34-3fae440489c6.jpg?v=1684515925",
        description: "Uma jovem aventureira parte em uma jornada pelo oceano para salvar seu povo."
    },
    {
        id: 2,
        title: "Frozen",
        year: 2013,
        category: "Fantasia",
        studio: "Disney",
        symbol: "❄️",
        poster: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
        description: "Anna embarca em uma aventura para encontrar sua irmã Elsa e salvar o reino de Arendelle."
    },
    {
        id: 3,
        title: "Encanto",
        year: 2021,
        category: "Fantasia",
        studio: "Disney",
        symbol: "🦋",
        poster: "https://image.tmdb.org/t/p/w440_and_h660_face/A6pILOKgedSYHSTL2fcm5X0I4a.jpg",
        description: "A família Madrigal vive em uma casa mágica, mas Mirabel precisa descobrir como salvar esse encanto."
    },
    {
        id: 4,
        title: "O Rei Leão",
        year: 1994,
        category: "Aventura",
        studio: "Disney",
        symbol: "🦁",
        poster: "https://image.tmdb.org/t/p/w500/dzBtMocZuJbjLOXvrl4zGYigDzh.jpg",
        description: "Simba precisa encontrar seu lugar no ciclo da vida e assumir seu destino."
    },
    {
        id: 5,
        title: "Zootopia",
        year: 2016,
        category: "Animação",
        studio: "Disney",
        symbol: "🦊",
        poster: "https://image.tmdb.org/t/p/w500/hlK0e0wAQ3VLuJcsfIYPvb4JVud.jpg",
        description: "Uma coelha policial e uma raposa esperta investigam um mistério na cidade de Zootopia."
    },
    {
        id: 6,
        title: "Toy Story",
        year: 1995,
        category: "Animação",
        studio: "Pixar",
        symbol: "🤠",
        poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
        description: "Os brinquedos de Andy vivem aventuras quando ninguém está olhando."
    },
    {
        id: 7,
        title: "Procurando Nemo",
        year: 2003,
        category: "Aventura",
        studio: "Pixar",
        symbol: "🐠",
        poster: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
        description: "Marlin atravessa o oceano em busca de seu filho Nemo."
    },
    {
        id: 8,
        title: "Divertida Mente",
        year: 2015,
        category: "Animação",
        studio: "Pixar",
        symbol: "🧠",
        poster: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg",
        description: "Conheça as emoções que vivem na mente de Riley e ajudam a guiar sua vida."
    },
    {
        id: 9,
        title: "Ratatouille",
        year: 2007,
        category: "Comédia",
        studio: "Pixar",
        symbol: "🐀",
        poster: "https://images.squarespace-cdn.com/content/v1/51cdafc4e4b09eb676a64e68/1470687893595-ZNM09S43VNOSBDWWRSDW/08_rat.jpg",
        description: "Remy é um ratinho que sonha em se tornar um grande chef de cozinha."
    },
    {
        id: 10,
        title: "Viva: A Vida é uma Festa",
        year: 2017,
        category: "Fantasia",
        studio: "Pixar",
        symbol: "🎸",
        poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
        description: "Miguel embarca em uma aventura pelo mundo dos mortos para descobrir a história de sua família."
    },
    {
        id: 11,
        title: "A Pequena Sereia",
        year: 1989,
        category: "Fantasia",
        studio: "Disney",
        symbol: "🧜‍♀️",
        poster: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg",
        description: "Ariel sonha em conhecer o mundo dos humanos e viver novas aventuras."
    },
    {
        id: 12,
        title: "Aladdin",
        year: 1992,
        category: "Aventura",
        studio: "Disney",
        symbol: "🪔",
        poster: "https://image.tmdb.org/t/p/w500/3iYQTLGoy7QnjcUYRJy4YrAgGvp.jpg",
        description: "Aladdin encontra uma lâmpada mágica e conhece um gênio capaz de realizar desejos."
    },
    {
        id: 13,
        title: "Mulan",
        year: 1998,
        category: "Aventura",
        studio: "Disney",
        symbol: "⚔️",
        poster: "https://image.tmdb.org/t/p/w500/5TYgKxYhnhRNNwqnRAKHkgfqi2G.jpg",
        description: "Mulan assume um grande desafio para proteger sua família e seu país."
    },
    {
        id: 14,
        title: "Valente",
        year: 2012,
        category: "Aventura",
        studio: "Pixar",
        symbol: "🏹",
        poster: "https://image.tmdb.org/t/p/w500/1XAuDtMWpL0sYSFK0R6EZate2Ux.jpg",
        description: "Merida desafia antigas tradições e precisa enfrentar as consequências de suas escolhas."
    },
    {
        id: 15,
        title: "Up: Altas Aventuras",
        year: 2009,
        category: "Aventura",
        studio: "Pixar",
        symbol: "🎈",
        poster: "https://cinemagia.files.wordpress.com/2009/08/up-altas-aventuras-poster.jpg",
        description: "Carl e Russell embarcam em uma viagem extraordinária em uma casa cheia de balões."
    },
    {
        id: 16,
        title: "Os Incríveis",
        year: 2004,
        category: "Ação",
        studio: "Pixar",
        symbol: "🦸",
        poster: "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
        description: "Uma família de super-heróis precisa trabalhar unida para enfrentar uma nova ameaça."
    },
    {
        id: 17,
        title: "Luca",
        year: 2021,
        category: "Aventura",
        studio: "Pixar",
        symbol: "🌅",
        poster: "https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg",
        description: "Dois amigos vivem um verão inesquecível em uma cidade costeira italiana."
    },
    {
        id: 18,
        title: "Elementos",
        year: 2023,
        category: "Romance",
        studio: "Pixar",
        symbol: "🔥",
        poster: "https://image.tmdb.org/t/p/w500/6oH378KUfCEitzJkm07r97L0RsZ.jpg",
        description: "Em uma cidade onde os elementos vivem juntos, Faísca e Gota descobrem uma conexão especial."
    }
];

/* ELEMENTOS */

const movieGrid = document.getElementById("movieGrid");
const favoritesGrid = document.getElementById("favoritesGrid");
const searchInput = document.getElementById("searchInput");
const filterList = document.getElementById("filterList");
const movieDialog = document.getElementById("movieDialog");
const dialogClose = document.getElementById("dialogClose");
const dialogTitle = document.getElementById("dialogTitle");
const dialogTag = document.getElementById("dialogTag");
const dialogMeta = document.getElementById("dialogMeta");
const dialogDescription = document.getElementById("dialogDescription");
const dialogSymbol = document.getElementById("dialogSymbol");
const dialogFavorite = document.getElementById("dialogFavorite");
const heroWatch = document.getElementById("heroWatch");
const heroInfo = document.getElementById("heroInfo");
const movieCount = document.getElementById("movieCount");
const emptyMessage = document.getElementById("emptyMessage");
const favoritesEmpty = document.getElementById("favoritesEmpty");

let selectedCategory = "Todos";
let searchTerm = "";
let currentMovieId = null;
let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("cineora-favorites")) || [];
} catch {
    favorites = [];
}

function saveFavorites() {
    localStorage.setItem("cineora-favorites", JSON.stringify(favorites));
}

/* CARTÕES */

function createMovieCard(movie) {
    const isFavorite = favorites.includes(movie.id);

    return `
        <article class="movie-card">
            <div class="poster">
                <img class="poster-image"
                    src="${movie.poster}"
                    alt="Capa de ${movie.title}"
                    loading="lazy">

                <span class="poster-brand">${movie.studio}</span>
                <span class="poster-symbol">${movie.symbol}</span>
                <h3 class="poster-title">${movie.title}</h3>
            </div>

            <div class="movie-info">
                <h3>${movie.title}</h3>

                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span>${movie.category}</span>
                </div>

                <div class="card-actions">
                    <button class="card-button" data-details="${movie.id}">
                        Ver detalhes
                    </button>

                    <button class="favorite-button ${isFavorite ? "active" : ""}"
                        data-favorite="${movie.id}">
                        ${isFavorite ? "♥️" : "♡"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

/* IMAGENS */

function activateImageFallbacks(container) {
    if (!container) return;

    container.querySelectorAll(".poster-image").forEach(image => {
        image.addEventListener("error", function () {
            this.style.display = "none";
            this.closest(".poster")?.classList.add("image-error");
        });

        image.addEventListener("load", function () {
            this.closest(".poster")?.classList.add("has-image");
        });

        if (image.complete && image.naturalWidth > 0) {
            image.closest(".poster")?.classList.add("has-image");
        }
    });
}

/* CATÁLOGO */

function renderMovies() {
    const filtered = movies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(searchTerm);
        const matchesCategory =
            selectedCategory === "Todos" ||
            movie.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    movieGrid.innerHTML = filtered.map(createMovieCard).join("");

    activateImageFallbacks(movieGrid);

    movieCount.textContent = `${filtered.length} filmes`;

    emptyMessage.hidden = filtered.length !== 0;

    renderFavorites();
}

/* FILTROS */

if (filterList) {
    filterList.addEventListener("click", event => {
        const button = event.target.closest("[data-category]");
        if (!button) return;

        selectedCategory = button.dataset.category;

        filterList.querySelectorAll(".filter-chip").forEach(chip => {
            chip.classList.toggle("active", chip === button);
        });

        renderMovies();
    });
}

/* PESQUISA */

if (searchInput) {
    searchInput.addEventListener("input", event => {
        searchTerm = event.target.value.toLowerCase().trim();
        renderMovies();
    });
}

/* FAVORITOS */

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveFavorites();
    renderMovies();

    if (currentMovieId === id && movieDialog.open) {
        updateDialogFavorite();
    }
}

function renderFavorites() {
    const favoriteMovies = movies.filter(movie =>
        favorites.includes(movie.id)
    );

    favoritesGrid.innerHTML = favoriteMovies.map(createMovieCard).join("");

    activateImageFallbacks(favoritesGrid);

    favoritesEmpty.hidden = favoriteMovies.length !== 0;
}

/* DETALHES */

function openMovieDetails(id) {
    const movie = movies.find(item => item.id === id);
    if (!movie) return;

    currentMovieId = id;

    dialogTitle.textContent = movie.title;
    dialogTag.textContent = movie.studio;
    dialogMeta.innerHTML = `<span>${movie.year}</span> • <span>${movie.category}</span>`;
    dialogDescription.textContent = movie.description;
    dialogSymbol.textContent = movie.symbol;

    updateDialogFavorite();

    movieDialog.showModal();
}

function updateDialogFavorite() {
    const isFavorite = favorites.includes(currentMovieId);

    dialogFavorite.textContent = isFavorite
        ? "♥️ Remover dos favoritos"
        : "♡ Adicionar à minha lista";
}

dialogClose.addEventListener("click", () => movieDialog.close());

dialogFavorite.addEventListener("click", () => {
    if (currentMovieId !== null) {
        toggleFavorite(currentMovieId);
    }
});

movieDialog.addEventListener("click", event => {
    if (event.target === movieDialog) {
        movieDialog.close();
    }
});

/* CLIQUES NOS FILMES */

document.addEventListener("click", event => {
    const details = event.target.closest("[data-details]");
    const favorite = event.target.closest("[data-favorite]");

    if (details) {
        openMovieDetails(Number(details.dataset.details));
    }

    if (favorite) {
        toggleFavorite(Number(favorite.dataset.favorite));
    }
});

/* BANNER — HOMEM-ARANHA */

function openSpiderMan() {
    dialogTitle.textContent = "Homem-Aranha";
    dialogTag.textContent = "Marvel";
    dialogMeta.innerHTML = "<span>2016</span> • <span>Animação</span> • <span>1h 47min</span>";
    dialogDescription.textContent =
        "Um herói que precisa equilibrar sua vida pessoal com a responsabilidade de proteger a cidade.";
    dialogSymbol.textContent = "🕷️";

    dialogFavorite.style.display = "none";
    movieDialog.showModal();
}

heroWatch.addEventListener("click", openSpiderMan);
heroInfo.addEventListener("click", openSpiderMan);

movieDialog.addEventListener("close", () => {
    dialogFavorite.style.display = "";
});

/* MENU MOBILE */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("mobile-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("mobile-open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

/* INICIALIZAÇÃO */

renderMovies();

console.log("CINEORA carregado com sucesso!");