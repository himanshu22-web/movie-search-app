export default function FilmStripPagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const window = 2;
  const pages = [];
  const start = Math.max(1, page - window);
  const end = Math.min(totalPages, page + window);
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <nav className="filmstrip" aria-label="Pagination">
      <div className="sprockets" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="hole" />
        ))}
      </div>
      <div className="frames">
        <button
          className="frame nav"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          ‹
        </button>

        {start > 1 && (
          <>
            <button className="frame" onClick={() => onChange(1)}>
              1
            </button>
            {start > 2 && <span className="ellipsis">···</span>}
          </>
        )}

        {pages.map((p) => (
          <button
            key={p}
            className={`frame ${p === page ? "active" : ""}`}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
          >
            {p}
          </button>
        ))}

        {end < totalPages && (
          <>
            {end < totalPages - 1 && <span className="ellipsis">···</span>}
            <button className="frame" onClick={() => onChange(totalPages)}>
              {totalPages}
            </button>
          </>
        )}

        <button
          className="frame nav"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          ›
        </button>
      </div>
      <div className="sprockets" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="hole" />
        ))}
      </div>
    </nav>
  );
}
