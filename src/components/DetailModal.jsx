import { useState, useEffect } from "react";
import StarRating from "./StarRating.jsx";
import { IMG_BASE, fetchMovieDetails } from "../api/tmdb.js";

export default function DetailModal({ movie, apiKey, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchMovieDetails(apiKey, movie.id)
      .then((data) => {
        if (!cancelled) {
          setDetails(data);
          setLoading(false);
        }
      })
      .catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [movie.id, apiKey]);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [onClose]);

  const poster = movie.poster_path ? `${IMG_BASE}/w500${movie.poster_path}` : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <div className="modal-poster">
          {poster ? (
            <img src={poster} alt={movie.title} />
          ) : (
            <div className="card-poster-fallback">
              <span>{movie.title}</span>
            </div>
          )}
        </div>
        <div className="modal-body">
          <h2>{movie.title}</h2>
          <div className="modal-subrow">
            <StarRating value={movie.vote_average || 0} />
            <span>{movie.release_date ? movie.release_date.slice(0, 4) : "—"}</span>
            {details?.runtime ? <span>{details.runtime} min</span> : null}
          </div>

          {!loading && details?.genres?.length > 0 && (
            <div className="genre-row">
              {details.genres.map((g) => (
                <span className="genre-pill" key={g.id}>
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <p className="modal-overview">
            {movie.overview || "No synopsis available for this title."}
          </p>

          {loading && <p className="modal-loading">Loading more details…</p>}

          {!loading && details?.tagline && (
            <p className="modal-tagline">“{details.tagline}”</p>
          )}
        </div>
      </div>
    </div>
  );
}
