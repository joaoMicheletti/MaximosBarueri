
/* =========================================
   PRODUTOS
========================================= */

const burgers = [
    {
        name: "GRAND BACON",

        description:
            "1 Hanbúrguer, Queijo Prato, Bacon e Molho à escolha",

        heroTitle:
            "GRAND BACON",

        heroDescription:
            "Uma combinação irresistível de ingredientes selecionados e preparo artesanal.",

        image: "./assets/burguer01.webp",
        hero: "./assets/burguer01.webp"
    },

    {
        name: "MISTER SALAD",

        description:
            "Blend artesanal, perfeito para à sua dieta.",

        heroTitle:
            "MISTER SALAD",

        heroDescription:
            "A combinação perfeita entre suculência, crocância e muito sabor.",

        image: "./assets/burger-02.webp",
        hero: "./assets/burger-02.webp"
    },

    {
        name: "PRIME CHEESE",

        description:
            "1 Hanbúrguer, Queijo, Prato, Bacon, Catupiry, Cebola Roxa e Molho à escolha",

        heroTitle:
            "PRIME CHEESE",

        heroDescription:
            "Para quem acredita que um hambúrguer nunca é suficiente.",

        image: "./assets/burger-03.webp",
        hero: "./assets/burger-03.webp"
    },

    {
        name: "BEST BEEF",

        description:
            "1 Hanbúrguer, 2 Fatias de Queijo Prato e Molho à escolha",

        heroTitle:
            "BEST BEEF",

        heroDescription:
            "Uma combinação especial com personalidade em cada mordida.",

        image: "./assets/burger-04.webp",
        hero: "./assets/burger-04.webp"
    }
];


/* =========================================
   ELEMENTOS
========================================= */

const orbitTrack = document.getElementById("orbitTrack");

const nextButton = document.getElementById("nextBurger");

const heroImage = document.getElementById("heroImage");

const heroTitle = document.getElementById("heroTitle");

const heroDescription =
    document.getElementById("heroDescription");

const productName = document.getElementById("productName");

const productDescription =
    document.getElementById("productDescription");

const productCounter =
    document.getElementById("productCounter");

const information =
    document.querySelector(".burger-information");


/* =========================================
   CONFIGURAÇÕES
========================================= */

const slots = [
    "slot-right",
    "slot-bottom",
    "slot-left",
    "slot-top"
];

let activeIndex = 0;

let isAnimating = false;

const animationDuration = 900;


/* =========================================
   CRIAÇÃO DOS PRODUTOS
========================================= */

function createOrbit() {

    burgers.forEach((burger, index) => {

        const item = document.createElement("div");

        item.classList.add("orbit-item");

        item.dataset.index = index;

        const image = document.createElement("img");

        image.src = burger.image;
        image.alt = burger.name;

        image.loading = "eager";

        item.appendChild(image);

        orbitTrack.appendChild(item);

    });

}


/* =========================================
   ATUALIZAÇÃO DAS POSIÇÕES
========================================= */

function updateOrbit() {

    const items = document.querySelectorAll(".orbit-item");

    items.forEach((item) => {

        const index = Number(item.dataset.index);

        const relativePosition =
            (index - activeIndex + burgers.length) % burgers.length;

        item.classList.remove(...slots);

        item.classList.add(slots[relativePosition]);

        item.setAttribute(
            "aria-hidden",
            relativePosition === 0 ? "false" : "true"
        );

    });

}


/* =========================================
   ATUALIZAÇÃO DAS INFORMAÇÕES
========================================= */

function updateInformation() {

    const burger = burgers[activeIndex];

    productName.textContent = burger.name;

    productDescription.textContent = burger.description;

    heroTitle.textContent = burger.heroTitle;

    heroDescription.textContent = burger.heroDescription;

    productCounter.textContent =
        `${String(activeIndex + 1).padStart(2, "0")} / 04`;

}


/* =========================================
   ATUALIZAÇÃO DA HERO
========================================= */

function updateHero() {

    const burger = burgers[activeIndex];

    heroImage.classList.add("changing");

    setTimeout(() => {

        heroImage.src = burger.hero;

        heroImage.alt = burger.name;

        heroImage.onload = () => {

            heroImage.classList.remove("changing");

            heroImage.onload = null;

        };

        if (heroImage.complete) {
            heroImage.classList.remove("changing");
        }

    }, 250);

}


/* =========================================
   PRÓXIMO PRODUTO
========================================= */

function nextProduct() {

    if (isAnimating) return;

    isAnimating = true;

    nextButton.disabled = true;

    information.classList.add("changing");

    // Avança o índice do produto
    activeIndex = (activeIndex + 1) % burgers.length;

    // Atualiza a posição dos quatro produtos
    updateOrbit();

    // Atualiza os conteúdos
    setTimeout(() => {

        updateInformation();

        updateHero();

        information.classList.remove("changing");

    }, 250);


    // Finaliza a animação
    setTimeout(() => {

        isAnimating = false;

        nextButton.disabled = false;

    }, animationDuration);

}


/* =========================================
   EVENTOS
========================================= */

nextButton.addEventListener("click", nextProduct);


/* =========================================
   INICIALIZAÇÃO
========================================= */

function initializeCarousel() {

    createOrbit();

    updateOrbit();

    updateInformation();

}

initializeCarousel();
