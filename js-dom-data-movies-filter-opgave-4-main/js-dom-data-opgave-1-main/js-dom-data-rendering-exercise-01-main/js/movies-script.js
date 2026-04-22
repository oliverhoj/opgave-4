"use strict";

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "science-fiction",
    year: 2010,
    duration: "2.28",
    img: "img/inception.webp",
    url: "https://www.imdb.com/title/tt1375666/",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    duration: "2.32",
    img: "img/the-dark-knight.webp",
    url: "https://www.imdb.com/title/tt0468569/",
  },
  {
    id: 3,
    title: "Forrest Gump",
    genre: "Drama",
    year: 1994,
    duration: "22.2",
    img: "img/forrest-gump.webp",
    url: "https://www.imdb.com/title/tt0109830/",
  },
  {
    id: 4,
    title: "Superbad",
    genre: "Comedy",
    year: 2007,
    duration: "1.53",
    img: "img/superbad.webp",
    url: "https://www.imdb.com/title/tt0829482",
  },
  {
    id: 5,
    title: "It",
    genre: "horror",
    year: 2017,
    duration: "2.15",
    img: "img/it.webp",
    url: "https://www.imdb.com/title/tt1396484/",
  },
  {
    id: 6,
    title: "The Hangover",
    genre: "Comedy",
    year: 2009,
    duration: "1.40",
    img: "img/the-hangover.webp",
    url: "https://www.imdb.com/title/tt1119646/",
  },
  {
    id: 7,
    title: "the conjuring",
    genre: "horror",
    year: 2013,
    duration: "1.52",
    img: "img/the-conjuring.webp",
    url: "https://www.imdb.com/title/tt1977011/",
  },
  {
    id: 8,
    title: "interstellar",
    genre: "science-fiction",
    year: 2014,
    duration: "2.49",
    img: "img/interstellar.webp",
    url: "https://www.imdb.com/title/tt0816692/",
  },
  {
    id: 9,
    title: "The Matrix",
    genre: "science-fiction",
    year: 1999,
    duration: "2.16",
    img: "img/the-matrix.webp",
    url: "https://www.imdb.com/title/tt0133093/",
  },
  {
    id: 10,
    title: "Pulp Fiction",
    genre: "Crime",
    year: 1994,
    duration: "2.34",
    img: "img/pulp-fiction.webp",
    url: "https://www.imdb.com/title/tt0110912/",
  },
];

const moviesContainer = document.querySelector("#movies-container");

const selectedCategory = document.querySelector("#category-select");
const searchInput = document.querySelector("#gsearch");
const form = document.querySelector("form");

function filterMovies() {
  const selectedValue = selectedCategory.value;
  const searchTerm = searchInput.value.toLowerCase().trim();

  let filteredMovies = movies;

  if (selectedValue !== "alle") {
    filteredMovies = filteredMovies.filter(
      (movie) => movie.genre.toLowerCase() === selectedValue.toLowerCase(),
    );
  }

  filteredMovies = filteredMovies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchTerm) ||
      movie.genre.toLowerCase().includes(searchTerm)
    );
  });

  displayMovies(filteredMovies);
}

function displayMovies(movieList) {
  // Her genemløber man alle film
  const html = movieList
    .map((item) => {
      return `
    <article>
        <h2>${item.title}</h2>
        <h3>${item.genre}</h3>
        <h3>${item.year}</h3>
        <p>${item.duration} hours</p>
        <figure>
            <a href="${item.url}" target="_blank" rel="noopener noreferrer"><img width="50" src="${item.img}" alt="${item.title}"></a>
            <figcaption>${item.title}</figcaption>
        </figure>
    </article>
  `;
    })
    .join(""); // her samler vi det hele med join ("") til en samlet HTML-streng

  moviesContainer.innerHTML = html;

  selectedCategory.addEventListener("change", filterMovies);
  searchInput.addEventListener("input", filterMovies);
}

displayMovies(movies);
