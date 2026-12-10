

const boutonMenu = document.querySelector("#bouton_menu");
const menuNavigation = document.querySelector("#menu_navigation");

boutonMenu.addEventListener("click", function() {
    menuNavigation.classList.toggle("visible");
});

let page = 1;

const apiKey = "e25f59ad";
const recherche = document.querySelector("#recherche")
const bouton_plus = document.querySelector("#plus_resultat");
const resultat_recherche = document.querySelector("#resultat_recherche");

function chargerFilms() {
    const url = "https://www.omdbapi.com/?apikey=" + apiKey + "&s=" + recherche.value.trim() + "&page=" + page;

    const reponse = fetch(url);
    
    reponse.then((infos_reponse) => {
            const reponse_deux = infos_reponse.json();

            reponse_deux.then((infos_convertis) => {
                console.log(infos_convertis);
                if (!infos_convertis.Search) {
                    return;
                }

                infos_convertis.Search.forEach((film) => {
 
                    const fiche = document.createElement("div");
                    fiche.className = "fiche";

                    const fiche_tm = document.createElement("div");
                    fiche_tm.className = "fiche_tr";

                    const titre = document.createElement("h3");
                    titre.className = "titre_fiche";
                    const poster = document.createElement("img");
                    poster.className = "poster_fiche";
                    const more = document.createElement("a");
                    more.className = "more";


                    titre.textContent = film.Title;
                    if (film.Poster !== "N/A") {
                        poster.onerror = () => poster.remove();
                        poster.src = film.Poster;
                        fiche.appendChild(poster);
                    }
                    more.href = "movie.html?id=" + film.imdbID;
                    more.textContent = "En savoir plus";


                    fiche.appendChild(poster);

                    fiche.appendChild(fiche_tm);
                    fiche_tm.appendChild(titre);
                    fiche_tm.appendChild(more);

                    document.querySelector("#resultat_recherche").appendChild(fiche);
                    console.log(resultat_recherche.children.length);

                });

    
            });

        });
}

recherche.addEventListener("input", () => { 
    resultat_recherche.textContent = "";
    page = 1;

    if (recherche.value.trim().length >= 3) {
        chargerFilms();
    }});

bouton_plus.addEventListener("click", () => {
    page++;
    chargerFilms();
});
