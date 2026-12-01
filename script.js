const categorias = [

    {
        nome: "Recomendados para você",
        filmes: [
            ["Frozen", "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"],
            ["Moana", "https://image.tmdb.org/t/p/w500/4JeejGugONWpJkbnvL12hVoYEDa.jpg"],
            ["Encanto", "https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg"],
            ["Toy Story", "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"],
            ["Ratatouille", "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg"],
            ["Procurando Nemo", "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"]
        ]
    },

    {
        nome: "Filmes de aventura",
        filmes: [
            ["Avatar", "https://image.tmdb.org/t/p/w500/6a6b5f5f4b5b5b5b5b5b5b5b5b5b5b5b.jpg"],
            ["Piratas do Caribe", "https://image.tmdb.org/t/p/w500/poHwCZeWzJCShH7tOjg8RIoyjcw.jpg"],
            ["O Rei Leão", "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg"],
            ["Wall-E", "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg"],
            ["Luca", "https://image.tmdb.org/t/p/w500/8tABCBpzu3mZbzMB3sRzMEHEvJi.jpg"],
            ["Lightyear", "https://image.tmdb.org/t/p/w500/b9t3w1loraDh7hjdWmpcRCGODjZ.jpg"]
        ]
    },

    {
        nome: "Universo Marvel",
        filmes: [
            ["Vingadores: Ultimato", "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"],
            ["Pantera Negra", "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"],
            ["Homem-Aranha", "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"],
            ["Capitão América", "https://image.tmdb.org/t/p/w500/4t5I2c6n8G8V6G5G6.jpg"],
            ["Doutor Estranho", "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg"],
            ["Guardiões da Galáxia", "https://image.tmdb.org/t/p/w500/r7vm6d8v6m9m.jpg"]
        ]
    },

    {
        nome: "Animações para toda a família",
        filmes: [
            ["Divertida Mente 2", "https://image.tmdb.org/t/p/w500/9h2KgGXSmWigntKiQ4Fi6TN1H0s.jpg"],
            ["Os Incríveis", "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg"],
            ["Monstros S.A.", "https://image.tmdb.org/t/p/w500/sgheSKxZkttIe8ONsf2sWXPgip3.jpg"],
            ["Up: Altas Aventuras", "https://image.tmdb.org/t/p/w500/mFvoEwSfLqbcWwFsDjQebn8bzFe.jpg"],
            ["Coco", "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg"],
            ["Zootopia", "https://image.tmdb.org/t/p/w500/hlK0e0wD0w4.jpg"]
        ]
    }

];


// CRIAR AS FILEIRAS

const container = document.getElementById("fileiras");

categorias.forEach(categoria => {

    const secao = document.createElement("section");

    secao.classList.add("fileira");

    secao.innerHTML = `
        <h2 class="titulo-fileira">
            ${categoria.nome}
        </h2>

        <div class="filmes">

            ${categoria.filmes.map(filme => `

                <div class="filme" data-nome="${filme[0].toLowerCase()}">

                    <img
                        src="${filme[1]}"
                        alt="${filme[0]}"
                        loading="lazy"
                        onerror="this.src='https://placehold.co/300x450/102442/ffffff?text=Filme';"
                    >

                    <h3>${filme[0]}</h3>

                </div>

            `).join("")}

        </div>
    `;

    container.appendChild(secao);

});


// PESQUISA

const pesquisa = document.getElementById("searchInput");

pesquisa.addEventListener("input", () => {

    const texto = pesquisa.value.toLowerCase().trim();

    document.querySelectorAll(".fileira").forEach(fileira => {

        const filmes = fileira.querySelectorAll(".filme");

        let encontrados = 0;

        filmes.forEach(filme => {

            const nome = filme.dataset.nome;

            if (nome.includes(texto)) {

                filme.style.display = "block";
                encontrados++;

            } else {

                filme.style.display = "none";

            }

        });

        fileira.style.display =
            encontrados > 0 ? "block" : "none";

    });

});


// MINHA LISTA

const botaoLista = document.getElementById("listBtn");

let adicionado = false;

botaoLista.addEventListener("click", () => {

    adicionado = !adicionado;

    if (adicionado) {

        botaoLista.innerHTML = "✓ Adicionado";

    } else {

        botaoLista.innerHTML = "＋ Minha Lista";

    }

});


// ASSISTIR

document.getElementById("watchBtn")
    .addEventListener("click", () => {

        alert(
            "Bem-vindo ao catálogo Avatar! " +
            "Projeto escolar demonstrativo."
        );

    });


// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");

const nav = document.querySelector(".nav");

if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

        nav.classList.toggle("open");

    });

}


// LINKS

document.querySelectorAll(".nav a").forEach(link => {

    link.addEventListener("click", () => {

        document.querySelectorAll(".nav a")
            .forEach(a => a.classList.remove("active"));

        link.classList.add("active");

        nav.classList.remove("open");

    });

});