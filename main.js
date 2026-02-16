import { API_KEY } from './apikey.js';

const searchForm   = document.getElementById('searchForm');
const searchInput  = document.getElementById('searchInput');
const results      = document.getElementById('results');
const modal        = new bootstrap.Modal(document.getElementById('movieModal'));
const modalBody    = document.getElementById('modalBody');

let observer = null;

// ─── Create movie card ────────────────────────────────────────
function createMovieCard(movie) {
  const poster = movie.Poster !== 'N/A'
    ? `<img src="${movie.Poster}" class="card-img-top movie-poster" alt="${movie.Title}">`
    : `<div class="no-poster">No poster available</div>`;

  return `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 movie-card">
      <div class="card h-100 shadow">
        ${poster}
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${movie.Title}</h5>
          <p class="card-text text-muted mt-auto">${movie.Year}</p>
          <button class="btn btn-outline-primary mt-2 read-more" data-imdbid="${movie.imdbID}">
            Read more
          </button>
        </div>
      </div>
    </div>
  `;
}

// ─── Fetch search results ─────────────────────────────────────
async function fetchMovies(term) {
  try {
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(term)}&type=movie`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.Response === 'False') {
      return [];
    }
    return data.Search || [];
  } catch (err) {
    console.error(err);
    return [];
  }
}

// ─── Fetch detailed movie info ────────────────────────────────
async function fetchMovieDetails(imdbID) {
  try {
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.Response === 'False') return null;
    return data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

// ─── Show movie in modal ──────────────────────────────────────
async function showDetails(imdbID) {
  modalBody.innerHTML = '<p class="text-center my-4">Loading...</p>';
  modal.show();

  const movie = await fetchMovieDetails(imdbID);
  if (!movie) {
    modalBody.innerHTML = '<p class="text-danger text-center">Movie not found</p>';
    return;
  }

  const poster = movie.Poster !== 'N/A'
    ? `<img src="${movie.Poster}" class="img-fluid rounded mb-3" alt="${movie.Title}">`
    : '<p class="text-muted text-center">No poster available</p>';

  modalBody.innerHTML = `
    ${poster}
    <h3>${movie.Title} (${movie.Year})</h3>
    <p><strong>Rated:</strong> ${movie.Rated} • <strong>Runtime:</strong> ${movie.Runtime}</p>
    <p><strong>Genre:</strong> ${movie.Genre}</p>
    <p><strong>Director:</strong> ${movie.Director}</p>
    <hr>
    <p>${movie.Plot || 'No plot summary available.'}</p>
  `;
}

// ─── Intersection Observer for animation ──────────────────────
function initObserver() {
  if (observer) observer.disconnect();

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // optional: animate only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px 80px 0px'
  });

  document.querySelectorAll('.movie-card:not(.visible)').forEach(card => {
    observer.observe(card);
  });
}

// ─── Main search handler ──────────────────────────────────────
async function performSearch() {
  const term = searchInput.value.trim();
  if (!term) return;

  results.innerHTML = '<p class="text-center my-5">Searching...</p>';

  const movies = await fetchMovies(term);

  results.innerHTML = movies.length === 0
    ? '<p class="text-center lead my-5">No movies found.</p>'
    : movies.map(createMovieCard).join('');

  initObserver();

  // Add click listeners to "Read more" buttons
  document.querySelectorAll('.read-more').forEach(btn => {
    btn.addEventListener('click', () => {
      const imdbID = btn.dataset.imdbid;
      showDetails(imdbID);
    });
  });
}

// ─── Event listeners ──────────────────────────────────────────
searchForm.addEventListener('submit', e => {
  e.preventDefault();
  performSearch();
});

// Optional: live search (uncomment if wanted)
// let timeout;
// searchInput.addEventListener('input', () => {
//   clearTimeout(timeout);
//   timeout = setTimeout(performSearch, 500);
// });