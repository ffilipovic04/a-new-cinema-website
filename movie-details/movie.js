const mockMovies = [
  {
    id: 1,
    title: "Star Cars: Event Horizon",
    year: 2024,
    rating: 8.5,
    featured: true,
    poster: "./star-cars.png",
  },
  {
    id: 2,
    title: "Star Cars: Dark Matter",
    year: 2016,
    rating: 7.9,
    featured: false,
    poster: "./star-cars.png",
  },
  {
    id: 3,
    title: "Star Cars: Zero Gravity",
    year: 2017,
    rating: 8.0,
    featured: false,
    poster: "./star-cars.png",
  },
  {
    id: 4,
    title: "Star Cars: Nebula Circuit",
    year: 2017,
    rating: 8.0,
    featured: false,
    poster: "./star-cars.png",
  },
];

const grid = document.getElementById("movie-grid");

const repeatedMovies = Array.from({ length: 3 }, (_, round) =>
  mockMovies.map((movie) => ({
    ...movie,
    id: `${movie.id}-${round + 1}`,
  }))
).flat();

function createMovieCard(movie) {
  const article = document.createElement("article");
  article.className = "movie-card";
  if (movie.featured) {
    article.classList.add("movie-card--featured");
  }

  const img = document.createElement("img");
  img.className = "movie-card__poster";
  img.src = movie.poster || "./star-cars.png";
  img.alt = `${movie.title} poster`;
  img.loading = "lazy";

  const title = document.createElement("h3");
  title.className = "movie-card__title";
  title.textContent = movie.title;

  article.append(img, title);
  return article;
}

if (grid) {
  const fragment = document.createDocumentFragment();
  repeatedMovies.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie));
  });
  grid.replaceChildren(fragment);
}