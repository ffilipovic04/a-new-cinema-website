// Sample movie data
const mockMovies = [
  {
    id: 1,
    title: "STAR CARS: EVENT HORIZON",
    year: 2024,
    rating: 8.5,
    genre: "Sci-Fi",
    ageRating: 13,
    durationMinutes: 128,
    featured: true,
    trailerUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    poster: "./star-cars.png",
    description:
      "A high-speed crew races across an orbital rift as a gravitational anomaly threatens the championship.",
  },
  {
    id: 2,
    title: "STAR CARS: DARK MATTER",
    year: 2016,
    rating: 7.9,
    genre: "Sci-Fi",
    ageRating: 13,
    durationMinutes: 114,
    featured: false,
    trailerUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    poster: "./star-cars.png",
    description:
      "Smugglers test prototype thrusters inside a dead sector where sensors fail and rivals close in.",
  },
  {
    id: 3,
    title: "STAR CARS: ZERO GRAVITY",
    year: 2017,
    rating: 8.0,
    genre: "Action",
    ageRating: 7,
    durationMinutes: 102,
    featured: false,
    trailerUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    poster: "./star-cars.png",
    description:
      "Weightless exhibition runs push rookie pilots to their limits above the atmosphere.",
  },
  {
    id: 4,
    title: "STAR CARS: NEBULA CIRCUIT",
    year: 2017,
    rating: 8.0,
    genre: "Action",
    ageRating: 11,
    durationMinutes: 119,
    featured: false,
    trailerUrl:
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1",
    poster: "./star-cars.png",
    description:
      "Teams gather for an endurance tournament through dust storms and plasma gates.",
  },
];

// Grid container
const grid = document.getElementById("movie-grid");

// Dialog elements
const dialog = document.getElementById("my-dialog");
const dialogTitle = document.getElementById("my-dialog-title");
const dialogId = document.getElementById("my-dialog-id");
const dialogYear = document.getElementById("my-dialog-year");
const dialogRating = document.getElementById("my-dialog-rating");
const dialogGenre = document.getElementById("my-dialog-genre");
const dialogAgeRating = document.getElementById("my-dialog-age-rating");
const dialogDescription = document.getElementById("my-dialog-description");
const dialogDurationMinutes = document.getElementById("my-dialog-duration");

// Trailer-knapp
const trailerActions = document.getElementById("trailer-actions");
const trailerBtn = document.getElementById("trailer_btn");
const trailerPopover = document.getElementById("trailer-popover");
const frameContainer = document.getElementById("frame-container");
const closeTrailerBtn = trailerPopover?.querySelector(
  ".trailer-popover__close",
);
let currentTrailerUrl = "";

function closeTrailer() {
  trailerPopover?.hidePopover?.();
  frameContainer?.replaceChildren();
}

closeTrailerBtn?.addEventListener("click", closeTrailer);

trailerPopover?.addEventListener("toggle", (event) => {
  if (event.newState === "closed") {
    frameContainer?.replaceChildren();
  }
});

function toEmbedUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;

    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
    if (u.hostname === "youtu.be") {
      const id = u.pathname.slice(1);
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null;
    }
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null;
    }
  } catch {}
  return null;
}

// Repeat mock data with unique IDs
const repeatedMovies = Array.from({ length: 9 }, (_, round) =>
  mockMovies.map((movie) => ({
    ...movie,
    id: `${movie.id}-${round + 1}`,
  })),
).flat();

// Populate dialog content + koppla trailer-knapp
function openMyDialog(movie) {
  if (!dialog || !movie) return;

  if (dialogTitle) dialogTitle.textContent = movie.title ?? "";
  if (dialogId) dialogId.textContent = `Film: ${movie.id}`;
  if (dialogYear)
    dialogYear.textContent = movie.year ? `År: ${movie.year}` : "";
  if (dialogRating)
    dialogRating.textContent = movie.rating ? `Betyg: ${movie.rating}` : "";
  if (dialogGenre)
    dialogGenre.textContent = movie.genre ? `Genre: ${movie.genre}` : "";
  if (dialogAgeRating)
    dialogAgeRating.textContent = movie.ageRating
      ? `Åldersgräns: ${movie.ageRating} år`
      : "";
  if (dialogDescription)
    dialogDescription.textContent = movie.description
      ? `Beskrivning: ${movie.description}`
      : "";
  if (dialogDurationMinutes)
    dialogDurationMinutes.textContent = movie.durationMinutes
      ? `Speltid: ${movie.durationMinutes} min`
      : "";

  const embedUrl = toEmbedUrl(movie.trailerUrl);
  currentTrailerUrl = embedUrl || "";
  if (trailerActions) {
    trailerActions.hidden = !embedUrl;
  }
}

trailerBtn?.addEventListener("click", () => {
  if (!currentTrailerUrl || !trailerPopover || !frameContainer) return;

  const iframe = document.createElement("iframe");
  iframe.src = currentTrailerUrl;
  iframe.title = "Filmtrailer";
  iframe.allow = "autoplay; fullscreen; picture-in-picture";
  iframe.allowFullscreen = true;

  frameContainer.replaceChildren(iframe);
  try {
    trailerPopover.showPopover?.();
  } catch (err) {
    frameContainer.replaceChildren();
    console.warn("Could not open trailer popover:", err);
  }
});

dialog?.addEventListener("toggle", (event) => {
  if (event.newState === "closed" && trailerActions) {
    trailerActions.hidden = true;
    currentTrailerUrl = "";
  }
});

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
