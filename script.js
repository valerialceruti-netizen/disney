/* ========================================
   CINEORA — CATÁLOGO DE FILMES
======================================== */

/* FILMES E CAPAS */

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
        poster: "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamNs8tJ2aO0aG.jpg",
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
        poster: "https://image.tmdb.org/t/p/w500/vpbaStTMt8qqXA0r7HNfwK0G1.jpg",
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


/* ========================================
   ELEMENTOS DA PÁGINA
======================================== */

const movieGrid = document.getElementById("movieGrid");
const favoritesGrid = document.getElementById("favoritesGrid");

const searchInput =
    document.getElementById("searchInput") ||
    document.querySelector("[data-search]") ||
    document.querySelector(".search-box input");

const categoryFilters =
    document.getElementById("categoryFilters") ||
    document.querySelector(".category-filters") ||
    document.querySelector(".filters");

const movieDialog = document.getElementById("movieDialog");
const dialogContent = document.getElementById("dialogContent");

let selectedCategory = "Todos";
let searchTerm = "";
let favorites = [];


/* ========================================
   FAVORITOS
======================================== */

try {
    favorites = JSON.parse(localStorage.getItem("cineora-favorites")) || [];
} catch (error) {
    favorites = [];
}

function saveFavorites() {
    try {
        localStorage.setItem(
            "cineora-favorites",
            JSON.stringify(favorites)
        );
    } catch (error) {
        console.warn("Não foi possível salvar os favoritos.");
    }
}


/* ========================================
   CRIAR FILMES
======================================== */

function createMovieCard(movie) {
    const isFavorite = favorites.includes(movie.id);

    return `
        <article class="movie-card">

            <div class="poster">

                <img
                    class="poster-image"
                    src="${movie.poster}"
                    alt="Capa do filme ${movie.title}"
                    loading="lazy"
                >

                <span class="poster-brand">
                    ${movie.studio}
                </span>

                <span class="poster-symbol">
                    ${movie.symbol}
                </span>

                <h3 class="poster-title">
                    ${movie.title}
                </h3>

            </div>

            <div class="movie-info">

                <h3>${movie.title}</h3>

                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span>${movie.category}</span>
                </div>

                <div class="card-actions">

                    <button
                        class="card-button"
                        data-details="${movie.id}"
                        type="button"
                    >
                        Ver detalhes
                    </button>

                    <button
                        class="favorite-button ${isFavorite ? "active" : ""}"
                        data-favorite="${movie.id}"
                        type="button"
                        aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
                        title="Favoritar"
                    >
                        ${isFavorite ? "♥" : "♡"}
                    </button>

                </div>

            </div>

        </article>
    `;
}


/* ========================================
   CORRIGIR IMAGENS QUE NÃO CARREGAREM
======================================== */

function activateImageFallbacks(container) {
    if (!container) return;

    const images = container.querySelectorAll(".poster-image");

    images.forEach((image) => {
        image.addEventListener("error", function () {
            const poster = this.closest(".poster");

            if (poster) {
                poster.classList.add("image-error");
            }

            this.style.display = "none";
        }, { once: true });

        image.addEventListener("load", function () {
            const poster = this.closest(".poster");

            if (poster) {
                poster.classList.add("has-image");
                poster.classList.remove("image-error");
            }
        }, { once: true });

        if (image.complete && image.naturalWidth > 0) {
            const poster = image.closest(".poster");

            if (poster) {
                poster.classList.add("has-image");
            }
        }
    });
}


/* ========================================
   EXIBIR FILMES
======================================== */

function renderMovies() {
    if (!movieGrid) {
        console.error("Não encontrei o elemento #movieGrid no HTML.");
        return;
    }

    let filteredMovies = movies.filter((movie) => {
        const matchesSearch =
            movie.title.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "Todos" ||
            movie.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredMovies.length === 0) {
        movieGrid.innerHTML = `
            <p class="empty-message">
                Nenhum filme encontrado. Tente outra pesquisa.
            </p>
        `;
        return;
    }

    movieGrid.innerHTML = filteredMovies
        .map(createMovieCard)
        .join("");

    activateImageFallbacks(movieGrid);
    renderFavorites();
}


/* ========================================
   FILTROS DE CATEGORIA
======================================== */

const categories = [
    "Todos",
    "Animação",
    "Aventura",
    "Fantasia",
    "Ação",
    "Romance",
    "Comédia"
];

function createCategoryFilters() {
    if (!categoryFilters) {
        if (!movieGrid) return;

        const filters = document.createElement("div");
        filters.id = "categoryFilters";
        filters.className = "category-filters";

        movieGrid.parentNode.insertBefore(filters, movieGrid);

        categoryFiltersElement(filters);
        return;
    }

    categoryFiltersElement(categoryFilters);
}

function categoryFiltersElement(container) {
    container.innerHTML = categories.map((category) => `
        <button
            type="button"
            class="filter-chip ${category === selectedCategory ? "active" : ""}"
            data-category="${category}"
        >
            ${category}
        </button>
    `).join("");
}

function updateCategoryButtons() {
    document.querySelectorAll("[data-category]").forEach((button) => {
        button.classList.toggle(
            "active",
            button.dataset.category === selectedCategory
        );
    });
}


/* ========================================
   PESQUISA EM TEMPO REAL
======================================== */

if (searchInput) {
    searchInput.addEventListener("input", (event) => {
        searchTerm = event.target.value
            .toLowerCase()
            .trim();

        renderMovies();
    });
}


/* ========================================
   CLIQUES NOS FILTROS E CARDS
======================================== */

document.addEventListener("click", (event) => {

    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {
        selectedCategory = categoryButton.dataset.category;

        updateCategoryButtons();
        renderMovies();
        return;
    }

    const favoriteButton = event.target.closest("[data-favorite]");

    if (favoriteButton) {
        const movieId = Number(favoriteButton.dataset.favorite);

        toggleFavorite(movieId);
        return;
    }

    const detailsButton = event.target.closest("[data-details]");

    if (detailsButton) {
        const movieId = Number(detailsButton.dataset.details);

        openMovieDetails(movieId);
    }
});


/* ========================================
   ADICIONAR OU REMOVER FAVORITOS
======================================== */

function toggleFavorite(movieId) {
    if (favorites.includes(movieId)) {
        favorites = favorites.filter((id) => id !== movieId);
    } else {
        favorites.push(movieId);
    }

    saveFavorites();
    renderMovies();
}


/* ========================================
   MOSTRAR FAVORITOS
======================================== */

function renderFavorites() {
    if (!favoritesGrid) return;

    const favoriteMovies = movies.filter((movie) =>
        favorites.includes(movie.id)
    );

    if (favoriteMovies.length === 0) {
        favoritesGrid.innerHTML = `
            <p class="empty-message">
                Você ainda não adicionou filmes aos favoritos.
            </p>
        `;
        return;
    }

    favoritesGrid.innerHTML = favoriteMovies
        .map(createMovieCard)
        .join("");

    activateImageFallbacks(favoritesGrid);
}


/* ========================================
   DETALHES DO FILME
======================================== */

function openMovieDetails(movieId) {
    const movie = movies.find((item) => item.id === movieId);

    if (!movie || !movieDialog || !dialogContent) return;

    dialogContent.innerHTML = `
        <button
            class="dialog-close"
            type="button"
            aria-label="Fechar"
        >
            ×
        </button>

        <img
            class="dialog-poster"
            src="${movie.poster}"
            alt="Capa de ${movie.title}"
        >

        <span class="hero-tag">${movie.studio}</span>

        <h2>${movie.title}</h2>

        <div class="movie-meta">
            <span>${movie.year}</span>
            <span>${movie.category}</span>
        </div>

        <p>${movie.description}</p>

        <button
            class="btn-primary"
            type="button"
            data-favorite="${movie.id}"
        >
            ${favorites.includes(movie.id)
                ? "♥ Remover dos favoritos"
                : "♡ Adicionar aos favoritos"}
        </button>
    `;

    const closeButton = dialogContent.querySelector(".dialog-close");

    closeButton.addEventListener("click", () => {
        movieDialog.close();
    });

    const dialogImage = dialogContent.querySelector(".dialog-poster");

    dialogImage.addEventListener("error", () => {
        dialogImage.style.display = "none";
    });

    if (typeof movieDialog.showModal === "function") {
        movieDialog.showModal();
    } else {
        movieDialog.setAttribute("open", "");
    }
}


/* ========================================
   FECHAR JANELA AO CLICAR FORA
======================================== */

if (movieDialog) {
    movieDialog.addEventListener("click", (event) => {
        if (event.target === movieDialog) {
            movieDialog.close();
        }
    });
}


/* ========================================
   MENU PARA CELULAR
======================================== */

const menuToggle =
    document.getElementById("menuToggle") ||
    document.querySelector(".menu-toggle");

const mobileMenu =
    document.getElementById("mobileMenu") ||
    document.querySelector(".mobile-menu");

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        mobileMenu.classList.toggle("open");

        const isOpen = mobileMenu.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* ========================================
   BOTÃO DO BANNER
======================================== */

const heroButton =
    document.getElementById("heroWatchButton") ||
    document.querySelector(".hero .btn-primary");

if (heroButton) {
    heroButton.addEventListener("click", () => {
        const moana = movies.find((movie) => movie.id === 1);

        if (moana) {
            openMovieDetails(moana.id);
        }
    });
}


/* ========================================
   INICIALIZAÇÃO
======================================== */

createCategoryFilters();
renderMovies();

console.log("CINEORA carregado com sucesso!");