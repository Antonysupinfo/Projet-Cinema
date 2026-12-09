
import { getFilms } from "./api.js";

const barrederecherche = document.getElementById("searchInput");
const carrefilms = document.getElementById("films");
const boutonplus = document.getElementById("loadMore");

let page = 1;
let recherche = "";


async function rechercherFilms() {
    carrefilms.innerHTML = "";
    page = 1;

    recherche = barrederecherche.value;
boutonplus.style.display = "none";

if (recherche === "") {
    return;
}

boutonplus.style.display = "block";
    
    try {
        const resultat = await getFilms(recherche, page);

        if (resultat.Search) {
            resultat.Search.forEach(film => {
                const article = document.createElement("article");

                let affiche = film.Poster;

if (affiche === "N/A") {
    affiche = "images/no-poster.jpg";
}

article.innerHTML = `
    <img src="${affiche}" alt="Affiche de ${film.Title}">
                    <h3>${film.Title}</h3>
                    <p>${film.Year}</p>
                    <a href="movie.html?id=${film.imdbID}">
                        En savoir plus
                    </a>
                `;

                carrefilms.appendChild(article);
            });
        } else {
            carrefilms.innerHTML = "<p>Aucun film trouvé.</p>";
        }

    } catch (error) {
        carrefilms.innerHTML = "<p>Erreur lors de la recherche.</p>";
    }
}


let timer;

barrederecherche.addEventListener("input", () => {
    clearTimeout(timer);

    timer = setTimeout(() => {
        rechercherFilms();
    }, 500);
});

boutonplus.addEventListener("click", async () => {
    page++;
    const resultat = await getFilms(recherche, page);

    if (resultat.Search) {
        resultat.Search.forEach(film => {
            const article = document.createElement("article");

         let affiche = film.Poster;

if (affiche === "N/A") {
    affiche = "images/no-poster.jpg";
}

article.innerHTML = `
    <img src="${affiche}" alt="Affiche de ${film.Title}">
                <h3>${film.Title}</h3>
                <p>${film.Year}</p>
                <a href="movie.html?id=${film.imdbID}">
                    En savoir plus
                </a>
            `;

            carrefilms.appendChild(article);
        });
    }
});
