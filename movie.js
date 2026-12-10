const apiKey = "e25f59ad"

console.log(window.location.href);

const objet_contenant_les_parametres = new URLSearchParams(window.location.search);

const stock_id = objet_contenant_les_parametres.get("id");

const urlApi = "https://www.omdbapi.com/?apikey=" + apiKey + "&i=" + stock_id + "&plot=full";

const reponse = fetch(urlApi);
reponse.then(function(infos_brut) {
    console.log(infos_brut);
    const reponse_deux = infos_brut.json();

    reponse_deux.then(function(infos_convertis_js) {
        console.log(infos_convertis_js);

        document.querySelector("#titre-film").textContent = infos_convertis_js.Title;
        document.querySelector("#affiche-film").src = infos_convertis_js.Poster;
        document.querySelector("#genre-film").textContent = infos_convertis_js.Genre;
        document.querySelector("#annee-film").textContent = infos_convertis_js.Year;
        document.querySelector("#resume-film").textContent = infos_convertis_js.Plot;
        document.querySelector("#acteurs").textContent = infos_convertis_js.Actors;
        document.querySelector("#date-film").textContent = infos_convertis_js.Released ;
        document.querySelector("#note-film").textContent = infos_convertis_js.imdbRating + "/10";
    });
});