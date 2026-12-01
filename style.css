/* ================================
   CONFIGURAÇÕES GERAIS
================================ */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background: #080d19;
    color: #ffffff;
    font-family: 'Inter', sans-serif;
    overflow-x: hidden;
}

button,
input {
    font-family: inherit;
}

button {
    cursor: pointer;
    border: none;
}

a {
    color: inherit;
    text-decoration: none;
}

:root {
    --background: #080d19;
    --blue: #0877f9;
    --light-blue: #66b8ff;
    --text: #ffffff;
    --muted: #a8b0c3;
}


/* ================================
   MENU LATERAL
================================ */

.sidebar {
    position: fixed;
    left: 0;
    top: 0;

    width: 86px;
    height: 100vh;

    background: #070b14;

    display: flex;
    flex-direction: column;
    align-items: center;

    padding: 28px 0;

    z-index: 1000;

    transition: width 0.3s ease;
}

.sidebar:hover {
    width: 220px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 10px;

    color: #ffffff;

    margin-bottom: 60px;

    font-size: 21px;
    font-weight: 800;

    white-space: nowrap;
}

.logo > span:first-child {
    width: 38px;
    height: 38px;

    border-radius: 12px;

    background: linear-gradient(
        135deg,
        #1877ff,
        #4db8ff
    );

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 23px;
}

.logo-text {
    opacity: 0;
    transition: 0.2s;
}

.sidebar:hover .logo-text {
    opacity: 1;
}

.side-menu {
    display: flex;
    flex-direction: column;

    width: 100%;
    gap: 12px;
}

.menu-item {
    display: flex;
    align-items: center;

    height: 54px;

    padding: 0 28px;

    gap: 23px;

    color: #a8b0c3;

    transition: 0.25s;

    white-space: nowrap;
}

.menu-item:hover,
.menu-item.active {
    color: #ffffff;
}

.menu-item.active::before {
    content: "";

    position: absolute;
    left: 0;

    height: 28px;
    width: 3px;

    background: #4ca6ff;

    border-radius: 0 5px 5px 0;
}

.menu-icon {
    font-size: 23px;

    min-width: 30px;

    text-align: center;
}

.menu-item > span:last-child {
    opacity: 0;
    transition: 0.2s;
}

.sidebar:hover .menu-item > span:last-child {
    opacity: 1;
}

.sidebar-bottom {
    margin-top: auto;
    width: 100%;
}

.profile-mini {
    display: flex;
    align-items: center;

    padding: 0 24px;
    gap: 15px;

    color: #cbd1dd;

    white-space: nowrap;
}

.profile-mini > span {
    opacity: 0;
    transition: 0.2s;
}

.sidebar:hover .profile-mini > span {
    opacity: 1;
}

.avatar {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 38px;
    height: 38px;

    min-width: 38px;

    border-radius: 50%;

    background: linear-gradient(
        135deg,
        #3278ff,
        #73c8ff
    );

    font-weight: 700;
}


/* ================================
   CONTEÚDO
================================ */

.main-content {
    margin-left: 86px;

    min-height: 100vh;

    transition: margin-left 0.3s ease;
}

.sidebar:hover ~ .main-content {
    margin-left: 86px;
}


/* ================================
   BARRA SUPERIOR
================================ */

.topbar {
    height: 78px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 0 55px;

    position: absolute;

    top: 0;
    right: 0;
    left: 86px;

    z-index: 10;

    background: linear-gradient(
        to bottom,
        rgba(5, 9, 18, 0.65),
        transparent
    );
}

.welcome-text {
    font-size: 13px;
    color: rgba(255,255,255,0.7);
}

.topbar-right {
    display: flex;
    align-items: center;
    gap: 25px;
}

.search-box {
    display: flex;
    align-items: center;

    height: 42px;
    width: 230px;

    padding: 0 14px;

    border: 1px solid rgba(255,255,255,0.15);

    background: rgba(255,255,255,0.05);

    border-radius: 30px;

    transition: 0.3s;
}

.search-box:focus-within {
    width: 280px;

    border-color: #5caaff;

    background: rgba(255,255,255,0.1);
}

.search-icon {
    font-size: 22px;
    color: #aab7ca;

    margin-right: 8px;
}

.search-box input {
    width: 100%;

    background: transparent;
    border: none;
    outline: none;

    color: #ffffff;

    font-size: 12px;
}

.search-box input::placeholder {
    color: #9ca8ba;
}

.top-avatar {
    width: 36px;
    height: 36px;

    cursor: pointer;
}

.mobile-logo {
    display: none;
}


/* ================================
   BANNER PRINCIPAL
================================ */

.hero {
    height: 670px;

    position: relative;

    display: flex;
    align-items: center;

    overflow: hidden;
}

.hero-background {
    position: absolute;

    inset: 0;

    background-image: url(
        "https://image.tmdb.org/t/p/original/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg"
    );

    background-position: center 35%;
    background-size: cover;

    transform: scale(1.01);

    animation: heroFade 1.2s ease;
}

.hero::after {
    content: "";

    position: absolute;
    inset: 0;

    background: linear-gradient(
        90deg,
        #080d19 0%,
        rgba(8,13,25,0.95) 10%,
        rgba(8,13,25,0.78) 34%,
        rgba(8,13,25,0.15) 70%,
        transparent 100%
    );
}

.hero-bottom-gradient {
    position: absolute;

    bottom: 0;
    left: 0;
    right: 0;

    height: 230px;

    background: linear-gradient(
        to top,
        #080d19,
        transparent
    );

    z-index: 2;
}

.hero-content {
    position: relative;

    z-index: 3;

    width: 600px;

    padding-left: 65px;

    margin-top: 70px;
}

.hero-tag {
    color: #82c8ff;

    font-size: 11px;
    font-weight: 700;

    letter-spacing: 3px;

    margin-bottom: 18px;

    display: flex;
    align-items: center;
    gap: 9px;
}

.tag-star {
    font-size: 15px;
}

.hero-logo {
    font-family: 'Cinzel', serif;

    font-size: clamp(45px, 6vw, 83px);

    font-weight: 700;

    letter-spacing: 8px;

    line-height: 1;

    text-shadow: 0 5px 25px rgba(0,0,0,0.4);
}

.hero-subtitle {
    font-family: 'Cinzel', serif;

    font-size: 19px;

    letter-spacing: 5px;

    color: #cce9ff;

    margin-top: 8px;
}

.hero-meta {
    display: flex;
    align-items: center;
    gap: 11px;

    margin-top: 22px;

    color: #d6deeb;

    font-size: 12px;
}

.meta-divider {
    color: #6caeff;
}

.hero-description {
    color: #d0d7e3;

    font-size: 14px;
    line-height: 1.8;

    margin-top: 22px;

    max-width: 460px;
}

.hero-buttons {
    display: flex;
    align-items: center;

    gap: 12px;

    margin-top: 28px;
}

.button-primary {
    height: 47px;

    padding: 0 25px;

    display: flex;
    align-items: center;
    justify-content: center;

    gap: 10px;

    background: #ffffff;

    color: #080d19;

    font-size: 12px;
    font-weight: 800;

    letter-spacing: 0.7px;

    border-radius: 5px;

    transition: 0.25s;
}

.button-primary:hover {
    background: #dcecff;

    transform: translateY(-2px);
}

.button-secondary {
    height: 47px;

    padding: 0 22px;

    display: flex;
    align-items: center;
    justify-content: center;

    gap: 10px;

    background: rgba(40,48,66,0.75);

    border: 1px solid rgba(255,255,255,0.1);

    color: #ffffff;

    font-size: 11px;
    font-weight: 700;

    letter-spacing: 0.5px;

    border-radius: 5px;

    transition: 0.25s;
}

.button-secondary:hover {
    background: rgba(80,95,120,0.75);
}

.hero-add {
    width: 47px;
    height: 47px;

    border-radius: 5px;

    background: rgba(40,48,66,0.75);

    border: 1px solid rgba(255,255,255,0.1);

    color: white;

    font-size: 27px;

    transition: 0.2s;
}

.hero-add:hover {
    background: #1d69c5;
}


/* ================================
   CATÁLOGO
================================ */

.catalog {
    position: relative;
    z-index: 5;

    padding: 0 50px;

    margin-top: -95px;
}

.movie-section {
    margin-bottom: 38px;
}

.section-header {
    display: flex;
    align-items: center;

    gap: 14px;

    margin-bottom: 17px;
}

.section-header h2 {
    font-size: 20px;
    font-weight: 700;

    letter-spacing: -0.4px;
}

.section-subtitle {
    color: #8996aa;

    font-size: 11px;
}

.movie-track {
    display: flex;
    align-items: flex-start;

    gap: 16px;

    overflow-x: auto;
    overflow-y: hidden;

    scroll-behavior: smooth;

    padding: 8px 5px 20px;

    scrollbar-width: none;
}

.movie-track::-webkit-scrollbar {
    display: none;
}


/* ================================
   CARDS
================================ */

.movie-card {
    position: relative;

    flex: 0 0 190px;

    width: 190px;

    border-radius: 9px;

    overflow: hidden;

    background: #151d2c;

    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;

    cursor: pointer;
}

.movie-card:hover {
    transform: scale(1.06);

    z-index: 4;

    box-shadow:
        0 12px 35px rgba(0,0,0,0.45),
        0 0 0 1px rgba(120,180,255,0.2);
}

.movie-poster {
    width: 100%;

    aspect-ratio: 2 / 3;

    position: relative;

    overflow: hidden;

    background: linear-gradient(
        135deg,
        #162b4b,
        #1b132d
    );
}

.movie-poster img {
    width: 100%;
    height: 100%;

    object-fit: cover;

    display: block;

    transition: transform 0.5s;
}

.movie-card:hover .movie-poster img {
    transform: scale(1.04);
}

.poster-fallback {
    display: none;

    width: 100%;
    height: 100%;

    position: absolute;

    align-items: center;
    justify-content: center;

    flex-direction: column;

    text-align: center;

    padding: 20px;

    background: linear-gradient(
        145deg,
        #142e54,
        #101422,
        #243c64
    );
}

.poster-fallback span {
    font-size: 30px;
    margin-bottom: 12px;
}

.poster-fallback strong {
    font-size: 12px;
    line-height: 1.5;
}

.movie-overlay {
    position: absolute;

    inset: 0;

    background: linear-gradient(
        to top,
        rgba(5,8,16,0.95),
        transparent 55%
    );

    opacity: 0;

    transition: 0.3s;
}

.movie-card:hover .movie-overlay {
    opacity: 1;
}

.card-actions {
    position: absolute;

    left: 12px;
    right: 12px;
    bottom: 13px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    opacity: 0;

    transform: translateY(10px);

    transition: 0.3s;
}

.movie-card:hover .card-actions {
    opacity: 1;
    transform: translateY(0);
}

.card-play {
    width: 34px;
    height: 34px;

    border-radius: 50%;

    background: white;

    color: #0a0d16;

    font-size: 13px;
}

.card-save {
    width: 34px;
    height: 34px;

    border-radius: 50%;

    background: rgba(20,30,48,0.85);

    border: 1px solid rgba(255,255,255,0.3);

    color: white;

    font-size: 20px;
}

.card-save.saved {
    background: #1979f6;
}

.movie-card-info {
    padding: 10px 2px 2px;
}

.movie-card-info h3 {
    font-size: 13px;
    font-weight: 600;

    color: #f1f4f9;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.movie-card-info p {
    font-size: 10px;

    color: #8290a5;

    margin-top: 5px;
}


/* ================================
   FILEIRAS E BOTÕES
================================ */

.row-container {
    position: relative;
}

.row-arrow {
    position: absolute;

    top: 40%;

    width: 43px;
    height: 70px;

    background: rgba(7,12,22,0.9);

    color: white;

    font-size: 27px;

    z-index: 10;

    border-radius: 6px;

    opacity: 0;

    transition: 0.2s;
}

.row-container:hover .row-arrow {
    opacity: 1;
}

.row-arrow:hover {
    background: #176cda;
}

.row-arrow.left {
    left: -5px;
}

.row-arrow.right {
    right: -5px;
}


/* ================================
   MINHA LISTA
================================ */

.saved-section {
    padding-top: 10px;
}

.empty-list {
    color: #8491a5;

    font-size: 13px;

    padding: 20px 5px 30px;
}

.saved-section:has(.movie-card) .empty-list {
    display: none;
}


/* ================================
   PESQUISA
================================ */

.search-empty {
    display: none;

    padding: 100px 20px;

    text-align: center;
}

.search-empty span {
    font-size: 45px;
    color: #7d95b5;
}

.search-empty h2 {
    font-size: 23px;
    margin-top: 20px;
}

.search-empty p {
    color: #8b98aa;
    margin-top: 10px;
    font-size: 13px;
}


/* ================================
   MODAL
================================ */

.modal {
    position: fixed;

    inset: 0;

    display: none;

    align-items: center;
    justify-content: center;

    z-index: 2000;

    padding: 20px;
}

.modal.show {
    display: flex;
}

.modal-overlay {
    position: absolute;

    inset: 0;

    background: rgba(0,0,0,0.82);

    backdrop-filter: blur(7px);
}

.modal-content {
    position: relative;

    width: min(700px, 100%);

    max-height: 90vh;

    overflow-y: auto;

    background: #101827;

    border: 1px solid rgba(255,255,255,0.1);

    border-radius: 13px;

    z-index: 2;

    animation: modalOpen 0.25s ease;
}

.modal-close {
    position: absolute;

    top: 15px;
    right: 15px;

    width: 36px;
    height: 36px;

    background: rgba(0,0,0,0.65);

    border-radius: 50%;

    color: white;

    font-size: 26px;

    z-index: 5;
}

.modal-image {
    height: 310px;

    background-position: center;
    background-size: cover;

    position: relative;
}

.modal-image::after {
    content: "";

    position: absolute;

    inset: 0;

    background: linear-gradient(
        to top,
        #101827,
        transparent
    );
}

.modal-info {
    padding: 25px 30px 35px;
}

.modal-title {
    font-family: 'Cinzel', serif;

    font-size: 30px;

    font-weight: 700;
}

.modal-meta {
    font-size: 12px;

    color: #9eacc0;

    margin-top: 12px;
}

.modal-info p {
    color: #c0cad9;

    font-size: 13px;

    line-height: 1.8;

    margin-top: 20px;
}

.modal-buttons {
    display: flex;
    gap: 12px;

    margin-top: 22px;
}


/* ================================
   RODAPÉ
================================ */

.footer {
    text-align: center;

    padding: 55px 20px 35px;

    color: #7c899e;

    font-size: 12px;
}

.footer-logo {
    font-size: 16px;

    color: #d5e6ff;

    letter-spacing: 4px;

    font-weight: 800;

    margin-bottom: 10px;
}

.footer span {
    display: block;
    margin-top: 15px;
    font-size: 10px;
}


/* ================================
   ANIMAÇÕES
================================ */

@keyframes heroFade {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes modalOpen {
    from {
        opacity: 0;
        transform: scale(0.96);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}


/* ================================
   RESPONSIVIDADE
================================ */

@media (max-width: 1000px) {

    .hero {
        height: 590px;
    }

    .hero-content {
        padding-left: 40px;
        width: 550px;
    }

    .catalog {
        padding: 0 30px;
    }

    .movie-card {
        flex: 0 0 165px;
        width: 165px;
    }

    .topbar {
        padding: 0 30px;
    }
}


@media (max-width: 700px) {

    .sidebar {
        display: none;
    }

    .main-content {
        margin-left: 0;
    }

    .topbar {
        left: 0;

        height: 65px;

        padding: 0 18px;
    }

    .mobile-logo {
        display: block;

        font-size: 14px;

        font-weight: 800;

        letter-spacing: 2px;
    }

    .welcome-text {
        display: none;
    }

    .topbar-right {
        gap: 10px;
    }

    .search-box {
        width: 155px;
        height: 35px;
    }

    .search-box:focus-within {
        width: 180px;
    }

    .search-box input {
        font-size: 10px;
    }

    .top-avatar {
        width: 32px;
        height: 32px;
        min-width: 32px;
    }

    .hero {
        height: 560px;

        align-items: flex-end;
    }

    .hero-background {
        background-position: 60% center;
    }

    .hero::after {
        background: linear-gradient(
            to top,
            #080d19 0%,
            rgba(8,13,25,0.92) 25%,
            rgba(8,13,25,0.25) 75%,
            rgba(8,13,25,0.1)
        );
    }

    .hero-bottom-gradient {
        height: 150px;
    }

    .hero-content {
        width: 100%;

        padding: 0 24px 90px;

        margin-top: 0;
    }

    .hero-logo {
        font-size: 47px;
        letter-spacing: 5px;
    }

    .hero-subtitle {
        font-size: 13px;
        letter-spacing: 3px;
    }

    .hero-description {
        font-size: 12px;
        line-height: 1.7;

        max-width: 100%;
    }

    .hero-meta {
        font-size: 10px;
        gap: 7px;
    }

    .hero-buttons {
        gap: 8px;
    }

    .button-primary,
    .button-secondary {
        height: 42px;

        padding: 0 13px;

        font-size: 9px;
    }

    .hero-add {
        height: 42px;
        width: 42px;
        min-width: 42px;
    }

    .catalog {
        padding: 0 18px;

        margin-top: -65px;
    }

    .section-header h2 {
        font-size: 16px;
    }

    .movie-section {
        margin-bottom: 25px;
    }

    .movie-track {
        gap: 12px;
    }

    .movie-card {
        flex: 0 0 135px;
        width: 135px;
    }

    .movie-card-info h3 {
        font-size: 11px;
    }

    .movie-card-info p {
        font-size: 9px;
    }

    .row-arrow {
        display: none;
    }

    .footer {
        padding-top: 30px;
    }

    .modal-image {
        height: 210px;
    }

    .modal-info {
        padding: 20px;
    }

    .modal-title {
        font-size: 22px;
    }

    .modal-buttons {
        flex-wrap: wrap;
    }

}


@media (max-width: 380px) {

    .hero-logo {
        font-size: 38px;
    }

    .hero-buttons {
        flex-wrap: wrap;
    }

    .movie-card {
        flex: 0 0 120px;
        width: 120px;
    }

}