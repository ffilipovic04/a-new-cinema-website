// Sample movie data
const mockMovies = [
  {
    id: 1,
    title: "STAR CARS: EVENT HORIZON",
    year: 2024,
    rating: 8.5,
    featured: true,
    genre: "Action, Sci-Fi, Adventure",
    durationMinutes: 128,
    ageRating: "11",
    status: "current",
    poster: "./star-cars.png",
    trailerUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description:
      "A high-speed crew races across an orbital rift as a gravitational anomaly threatens the championship.",
  },
  {
    id: 2,
    title: "STAR CARS: DARK MATTER",
    year: 2016,
    rating: 7.9,
    featured: false,
    genre: "Sci-Fi, Thriller",
    durationMinutes: 114,
    ageRating: "15",
    status: "current",
    poster: "./star-cars.png",
    trailerUrl: "https://vimeo.com/76979871",
    description:
      "Smugglers test prototype thrusters inside a dead sector where sensors fail and rivals close in.",
  },
  {
    id: 3,
    title: "STAR CARS: ZERO GRAVITY",
    year: 2017,
    rating: 8.0,
    featured: false,
    genre: "Action, Adventure",
    durationMinutes: 109,
    ageRating: "7",
    status: "archive",
    poster: "./star-cars.png",
    trailerUrl: null, // Testar saknad trailer (ingen knapp ska visas)
    description:
      "Weightless exhibition runs push rookie pilots to their limits above the atmosphere.",
  },
  {
    id: 4,
    title: "STAR CARS: NEBULA CIRCUIT",
    year: 2017,
    rating: 8.0,
    featured: false,
    genre: "Sci-Fi, Sport",
    durationMinutes: 121,
    ageRating: "11",
    status: "upcoming",
    poster: "./star-cars.png",
    trailerUrl: "not-a-valid-url", // Testar ogiltig URL (ska inte krascha sidan)
    description:
      "Teams gather for an endurance tournament through dust storms and plasma gates.",
  },
];

// Grid container
const grid = document.getElementById("movie-grid");

// Dialog elements (top-level so openMyDialog can be called from console too)
const dialog = document.getElementById("my-dialog");
const dialogTitle = document.getElementById("my-dialog-title");
const dialogYear = document.getElementById("my-dialog-year");
const dialogRating = document.getElementById("my-dialog-rating");
const dialogGenre = document.getElementById("my-dialog-genre");
const dialogAgeRating = document.getElementById("my-dialog-age-rating");
const dialogDescription = document.getElementById("my-dialog-description");
const dialogDurationMinutes = document.getElementById("my-dialog-duration");

// Populate and open dialog content
function openMyDialog(movie) {
  if (!dialog || !movie) return;
  if (dialogTitle) dialogTitle.textContent = movie.title ?? "";
  if (dialogYear) dialogYear.textContent = movie.year ? `År: ${movie.year}` : "";
  if (dialogRating) dialogRating.textContent = movie.rating ? `Betyg: ${movie.rating}` : "";
  if (dialogGenre) dialogGenre.textContent = movie.genre ? `Genre: ${movie.genre}` : "";
  if (dialogAgeRating) dialogAgeRating.textContent = movie.ageRating ? `Åldersgräns: ${movie.ageRating} år` : "";
  if (dialogDescription) dialogDescription.textContent = movie.description ? `Beskrivning: ${movie.description}` : "";
  if (dialogDurationMinutes) dialogDurationMinutes.textContent = movie.durationMinutes ? `Speltid: ${movie.durationMinutes} min` : "";

  if (typeof dialog.showPopover === "function" && !dialog.matches(":popover-open")) {
    dialog.showPopover();
  }
}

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