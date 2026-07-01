import { useState, useEffect, useCallback, useRef } from "react";
import { useDebouncedValue } from "./hooks/useDebouncedValue.js";
import { fetchMovies } from "./api/tmdb.js";
import MovieCard from "./components/MovieCard.jsx";
import FilmStripPagination from "./components/FilmStripPagination.jsx";
import DetailModal from "./components/DetailModal.jsx";
import ApiKeyGate from "./components/ApiKeyGate.jsx";

// If you put VITE_TMDB_API_KEY=xxxx in a .env file, the app skips the
// key-entry screen entirely and uses that key for every request.
const ENV_API_KEY = import.meta.env.VITE_TMDB_API_KEY || null;

export default function App() {
  const [apiKey, setApiKey] = useState(ENV_API_KEY);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query, 450);
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const heroRef = useRef(null);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  const loadMovies = useCallback(async (key, q, p) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchMovies(key, q, p);
      setMovies(data.results || []);
      setTotalPages(Math.min(data.total_pages || 1, 500));
    } catch (err) {
      setError(err.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!apiKey) return;
    loadMovies(apiKey, debouncedQuery, page);
  }, [apiKey, debouncedQuery, page, loadMovies]);

  const handlePageChange = (p) => {
    setPage(p);
    heroRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!apiKey) {
    return <ApiKeyGate onSubmit={setApiKey} />;
  }

  return (
    <div className="app">
      <header className="hero" ref={heroRef}>
        <div className="hero-inner">
          <p className="eyebrow">Movie Search</p>
          <h1 className="marquee-title">Find your next watch</h1>
          <div className="search-row">
            <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles — try “Dune” or “Studio Ghibli”"
              className="search-input"
            />
            {query && (
              <button className="search-clear" onClick={() => setQuery("")}>
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="main">
        <div className="section-heading">
          <h2>
            {debouncedQuery ? `Results for “${debouncedQuery}”` : "Popular right now"}
          </h2>
          {!loading && !error && (
            <span className="page-indicator">
              Page {page} of {totalPages}
            </span>
          )}
        </div>

        {error && <div className="error-banner">{error}</div>}

        {loading && (
          <div className="grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div className="card skeleton" key={i} />
            ))}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="empty-state">
            <p>No titles found. Try a different search.</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="grid">
            {movies.map((m) => (
              <MovieCard key={m.id} movie={m} onOpen={setSelectedMovie} />
            ))}
          </div>
        )}

        <FilmStripPagination page={page} totalPages={totalPages} onChange={handlePageChange} />
      </main>

      {selectedMovie && (
        <DetailModal
          movie={selectedMovie}
          apiKey={apiKey}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}
