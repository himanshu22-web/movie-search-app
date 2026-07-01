import StarRating from "./StarRating.jsx";
import { IMG_BASE } from "../api/tmdb.js";

export default function MovieCard({ movie, onOpen }) {
  const poster = movie.poster_path ? `${IMG_BASE}/w500${movie.poster_path}` : null;
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <button className="card" onClick={() => onOpen(movie)}>
      <div className="card-poster-wrap">
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" />
        ) : (
          <div className="card-poster-fallback">
            <span>{movie.title}</span>
          </div>
        )}
        <div className="card-overlay">
          <p className="card-overview">
            {movie.overview ? movie.overview : "No synopsis available."}
          </p>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-title-row">
          <h3>{movie.title}</h3>
          <StarRating value={movie.vote_average || 0} />
        </div>
        <span className="card-year">{year}</span>
      </div>
    </button>
  );
}
