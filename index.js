

const boutonMenu = document.querySelector("#bouton_menu");
const menuNavigation = document.querySelector("#menu_navigation");

boutonMenu.addEventListener("click", function() {
    menuNavigation.classList.toggle("visible");
});



const filmsCarrousel = [
    "interstellar.jpg",
    "tony.jpg",
    "hangover.jpg",
    "onepiece.jpg",
    "ironman.jpg"
];

const nomsCarrousel = [
    "Interstellar",
    "Tony",
    "Hangover",
    "One Piece",
    "Iron Man"
];

let indiceFilm = 0;

const precedent = document.querySelector("#precedent");
const suivant = document.querySelector("#suivant");
const imageCarrousel = document.querySelector("#image_carrousel");
const titreCarrousel = document.querySelector(".titre_carrousel");

function afficherImage(direction) {
    imageCarrousel.classList.remove("glissement_droite");
    imageCarrousel.classList.remove("glissement_gauche");

    imageCarrousel.src = filmsCarrousel[indiceFilm];
    titreCarrousel.textContent = nomsCarrousel[indiceFilm];

    void imageCarrousel.offsetWidth;

    if (direction === "droite") {
        imageCarrousel.classList.add("glissement_droite");
    }

    if (direction === "gauche") {
        imageCarrousel.classList.add("glissement_gauche");
    }
}

suivant.addEventListener("click", function() {
    indiceFilm++;

    if (indiceFilm >= filmsCarrousel.length) {
        indiceFilm = 0;
    }

    afficherImage("droite");
});

precedent.addEventListener("click", function() {
    indiceFilm--;

    if (indiceFilm < 0) {
        indiceFilm = filmsCarrousel.length - 1;
    }

    afficherImage("gauche");
});

afficherImage();


const films = [
    "tt0816692",
    "tt33095251",
    "tt1119646",
    "tt16183464",
    "tt0371746"
];

const apiKey = "e25f59ad";
const listefilms = document.querySelector(".listefilms");
const autres_films = document.querySelector("#autres_films");



function chargerFilms(debut, fin) {
    for (let i = debut; i < fin; i++) {
        const urlApi = "https://www.omdbapi.com/?apikey=" + apiKey + "&i=" + films[i];

        const reponse = fetch(urlApi);

        reponse.then(function(infos_brut) {
            console.log(infos_brut);
            const reponse_deux = infos_brut.json();

            reponse_deux.then(function(infos_convertis_js) {
                console.log(infos_convertis_js);

                const fiche = document.createElement("div");
                fiche.className = "fiche";

                const fiche_trm = document.createElement("div");
                fiche_trm.className = "fiche_trm";

                const titre = document.createElement("h3");
                titre.className = "titre_fiche";

                const poster = document.createElement("img");
                poster.className = "poster_fiche";

                const genre = document.createElement("p");
                genre.className = "genre";

                const more = document.createElement("a");
                more.className = "more";

                const resume = document.createElement("p");
                resume.className = "resume";

                titre.textContent = infos_convertis_js.Title;
                poster.src = infos_convertis_js.Poster;
                more.href = "movie.html?id=" + films[i];
                more.textContent = "En savoir plus";
                resume.textContent = infos_convertis_js.Plot;
                genre.textContent = infos_convertis_js.Genre;

                fiche.appendChild(poster);
                fiche.appendChild(fiche_trm);

                fiche_trm.appendChild(titre);
                fiche_trm.appendChild(genre);
                fiche_trm.appendChild(resume);
                fiche_trm.appendChild(more);

                document.querySelector(".listefilms").appendChild(fiche);
            });
        });
    }
}

chargerFilms(0, 3);

const autresFilms = document.querySelector("#autres_films");

autresFilms.addEventListener("click", function() {
    chargerFilms(3, films.length);
    autresFilms.remove();
});