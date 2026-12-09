
import { getFilmDetails } from "./api.js";

const filmDetails = document.getElementById("filmDetails");


const parametres = new URLSearchParams(window.location.search);
const id = parametres.get("id");


async function afficherDetails() {
    try {
        const detailfilm = await getFilmDetails(id);
        let affiche = detailfilm.Poster;

if (affiche === "N/A") {
    affiche = "images/no-poster.jpg";
}
let dateDVD = detailfilm.DVD;

if (dateDVD !== "N/A" && dateDVD) {
    const date = new Date(dateDVD);

    if (!isNaN(date.getTime())) {
        dateDVD = date.toLocaleDateString("fr-FR");
    } else {
        dateDVD = "Date indisponible";
    }
} else {
    dateDVD = "Date indisponible";

}
        filmDetails.innerHTML = `
            <h2>${detailfilm.Title}</h2>
            <img src="${affiche}" alt="Affiche du film ${detailfilm.Title}">
            <p><strong>Résumé :</strong> ${detailfilm.Plot}</p>
            <p><strong>Genre :</strong> ${detailfilm.Genre}</p>
            <p><strong>Acteurs :</strong> ${detailfilm.Actors}</p>
            <p><strong>Note IMDb :</strong> ${detailfilm.imdbRating}/10</p>
            <p><strong>Sortie DVD :</strong> ${dateDVD}</p>
        `;
    } catch (error) {
        filmDetails.innerHTML = "<p>Erreur lors du chargement du film.</p>";
    }
}

afficherDetails();
