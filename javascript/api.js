
const API_KEY = "f4d023af";

const API_URL = "https://www.omdbapi.com/";

export async function getFilms(search, page = 1) {
    const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(search)}&page=${page}`
    );

    const data = await response.json();

    return data;
}

export async function getFilmDetails(id) {
    const reponse = await fetch(
        `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`
    );

    const résultat = await reponse.json();

    return résultat;
}
