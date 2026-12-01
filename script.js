const categorias = [

    {
        nome: "Recomendados para você",
        filmes: [
            ["Frozen", "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg"],
            ["Toy Story", "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg"],
            ["Encanto", "https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg"],
            ["Moana", "https://image.tmdb.org/t/p/w500/4JeejGugONWpJkbnvL12hVoYEDa.jpg"],
            ["Wall-E", "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg"],
            ["O Rei Leão", "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg"]
        ]
    },

    {
        nome: "Em alta",
        filmes: [
            ["Star Wars", "https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg"],
            ["Vingadores: Ultimato", "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"],
            ["Divertida Mente 2", "https://image.tmdb.org/t/p/w500/9h2KgGXSmWigntKiQ4Fi6TN1H0s.jpg"],
            ["Piratas do Caribe", "https://image.tmdb.org/t/p/w500/poHwCZeWzJCShH7tOjg8RIoyjcw.jpg"],
            ["Homem-Aranha", "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"],
            ["Pantera Negra", "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"]
        ]
    },

    {
        nome: "Novidades no catálogo",
        filmes: [
            ["Luca", "https://image.tmdb.org/t/p/w500/8tABCBpzu3mZbzMB3sRzMEHEvJi.jpg"],
            ["Lightyear", "https://image.tmdb.org/t/p/w500/b9t3w1loraDh7hjdWmpcRCGODjZ.jpg"],
            ["Os Incríveis", "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg"],
            ["Procurando Nemo", "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg"],
            ["Ratatouille", "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg"],
            ["Monstros S.A.", "https://image.tmdb.org/t/p/w500/sgheSKxZkttIe8ONsf2sWXPgip3.jpg"]
        ]
    }

];


// CRIAR AS FILEIRAS

const fileiras = document.getElementById("fileiras");

categorias.forEach(categoria => {

    const secao = document.createElement("section");

    secao.classList.add("fileira");

    secao.innerHTML = `
        <h2>${categoria.nome} ›</h2>

        <div class="filmes">

            ${categoria.filmes.map(filme => `

                <div class="filme">

                    <img
                        src="${filme[1]}"
                        alt="${filme[0]}"
                        loading="lazy"
                    >

                    <h3>${filme[0]}</h3>

                </div>

            `).join("")}

        </div>
    `;

    fileiras.appendChild(secao);

});


// PESQUISA DE FILMES

const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("input", function() {

    const texto = pesquisa.value.toLowerCase();

    const todasFileiras = document.querySelectorAll(".fileira");

    todasFileiras.forEach(fileira => {

        const filmes = fileira.querySelectorAll(".filme");

        let encontrados = 0;

        filmes.forEach(filme => {

            const nome = filme.querySelector("h3")
                .textContent.toLowerCase();

            if (nome.includes(texto)) {
                filme.style.display = "block";
                encontrados++;
            } else {
                filme.style.display = "none";
            }

        });

        fileira.style.display = encontrados > 0 ? "block" : "none";

    });

});


// BOTÃO MINHA LISTA

const botaoLista = document.getElementById("botao-lista");

botaoLista.addEventListener("click", function() {

    botaoLista.textContent = "✓ Adicionado à lista";

    botaoLista.style.background = "#087cc5";

});


// BOTÃO ASSISTIR

document.querySelector(".assistir").addEventListener("click", function() {

    alert("Bem-vindo ao catálogo Disney! Este é um projeto escolar demonstrativo.");

});