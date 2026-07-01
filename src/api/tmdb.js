export const TMDB_BASE = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";

export async function fetchMovies(apiKey, query, page) {
  const endpoint = query
    ? `${TMDB_BASE}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(
        query
      )}&page=${page}&include_adult=false`
    : `${TMDB_BASE}/movie/popular?api_key=${apiKey}&page=${page}`;

  const res = await fetch(endpoint);
  if (!res.ok) {
    if (res.status === 401) {
      throw new Error(
        "That API key was rejected by TMDB. Double-check it and try again."
      );
    }
    throw new Error("Something went wrong talking to TMDB.");
  }
  return res.json();
}

export async function fetchMovieDetails(apiKey, movieId) {
  const res = await fetch(`${TMDB_BASE}/movie/${movieId}?api_key=${apiKey}`);
  if (!res.ok) throw new Error("Couldn't load extra details for this title.");
  return res.json();
}
