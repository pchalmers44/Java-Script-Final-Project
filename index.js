//http://www.omdbapi.com/?i=tt3896198&apikey=48429509
//http://www.omdbapi.com/?apikey=[yourkey]&
//http://img.omdbapi.com/?apikey=[yourkey]&

//https://www.omdbapi.com/?apikey=48429509&s=fast



async function fetchMovies(searchTerm) {
    const moviesListEl = document.querySelector('.movie-list');

    moviesListEl.innerHTML = "<p>Loading...</p>"
    
    const response = await fetch(`https://www.omdbapi.com/?apikey=48429509&s=${encodeURIComponent(searchTerm)}`);

    const moviesData = await response.json();
    

    if (!moviesData.Search || moviesData.Search.length === 0) {
        moviesListEl.innerHTML = "<p>No movies found</p>";
        return;
    }
    

    moviesListEl.innerHTML = moviesData.Search.map((movie) => movieHTML(movie)).join("");
}

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

form.addEventListener("submit", (event) => {
  event.preventDefault(); 

  const searchTerm = input.value.trim();

  if (!searchTerm) return;

  fetchMovies(searchTerm);
});

function movieHTML(movie) {
    return `<div class="movie-card">
            <div class="movie-card__container">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <img src="${movie.Poster}" alt="${movie.Title}">
            </div>
        </div>`;
}




