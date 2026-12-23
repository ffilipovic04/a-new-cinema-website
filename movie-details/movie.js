// Sample movie data
const mockMovies = [
  {
    id: 1,
    title: "STAR CARS: EVENT HORIZON",
    year: 2024,
    rating: 8.5,
    featured: true,
    poster: "./star-cars.png",
  },
  {
    id: 2,
    title: "STAR CARS: DARK MATTER",
    year: 2016,
    rating: 7.9,
    featured: false,
    poster: "./star-cars.png",
  },
  {
    id: 3,
    title: "STAR CARS: ZERO GRAVITY",
    year: 2017,
    rating: 8.0,
    featured: false,
    poster: "./star-cars.png",
  },
  {
    id: 4,
    title: "STAR CARS: NEBULA CIRCUIT",
    year: 2017,
    rating: 8.0,
    featured: false,
    poster: "./star-cars.png",
  },
];

// Grid container
const grid = document.getElementById("movie-grid");

// Repeat mock data with unique IDs
const repeatedMovies = Array.from({ length: 9 }, (_, round) =>
  mockMovies.map((movie) => ({
    ...movie,
    id: `${movie.id}-${round + 1}`,
  })),
).flat();

// Build a single movie card
function createMovieCard(movie) {
  const article = document.createElement("article");
  article.className = "movie-card";
  if (movie.featured) {
    article.classList.add("movie-card--featured");
  }

  // Popover trigger button
  const button = document.createElement("button");
  button.type = "button";
  button.className = "movie-card__button";
  button.setAttribute("aria-label", `${movie.title} – visa filmdetaljer`);
  button.setAttribute("popovertarget", "my-dialog");
  button.setAttribute("popovertargetaction", "show");

  // Poster image
  const img = document.createElement("img");
  img.className = "movie-card__poster";
  img.src = movie.poster || "./star-cars.png";
  img.alt = `${movie.title} poster`;
  img.loading = "lazy";

  // Movie title
  const title = document.createElement("h3");
  title.className = "movie-card__title";
  title.textContent = movie.title;

  // Dialog elements
  const dialog = document.getElementById("my-dialog");
  const dialogTitle = document.getElementById("my-dialog-title");
  const dialogId = document.getElementById("my-dialog-id");

  // Populate dialog content
  function openMyDialog(movie) {
    if (!dialog) return;
    if (dialogTitle) dialogTitle.textContent = movie.title;
    if (dialogId) dialogId.textContent = `Film: ${movie.id}`;
  }

  button.append(img, title);
  button.addEventListener("click", () => openMyDialog(movie));
  article.append(button);
  return article;
}

// Empty state element
const emptyState = document.getElementById("empty-state");

// Render grid or empty state
function renderMovies(movies) {
  if (!grid) return;

  // Handle empty list
  if (!movies || movies.length === 0) {
    grid.replaceChildren();
    grid.hidden = true;
    if (emptyState) emptyState.hidden = false;
    return;
  }

  grid.hidden = false;
  if (emptyState) emptyState.hidden = true;

  // Batch DOM updates
  const fragment = document.createDocumentFragment();
  movies.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie));
  });
  grid.replaceChildren(fragment);
}

// Initial render
renderMovies(repeatedMovies);