
import { getFilms } from "./api.js";

const carrefilms = document.getElementById("films");
const boutonplus = document.getElementById("loadMore");

let page = 1;
let filmproposé = "Ben 10";

async function afficherFilms() {
    try {
       const resultat = await getFilms(filmproposé, page);
const films = resultat.Search;

films.forEach(film => {
            const cartefilm = document.createElement("div");

            cartefilm.innerHTML = `
                <img src="${film.Poster}" alt="${film.Title}">
                <h3>${film.Title}</h3>
                <p>${film.Year}</p>
                <a href="movie.html?id=${film.imdbID}">
                    Voir les détails
                </a>
            `;

            carrefilms.appendChild(cartefilm);
        });

    } catch (error) {
        console.error("Erreur :", error);
    }
}

afficherFilms();

boutonplus.addEventListener("click", () => {
    page++;
    afficherFilms();
});
