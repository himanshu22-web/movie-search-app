export default function StarRating({ value }) {
  return (
    <div className="rating-badge" title={`${value.toFixed(1)} / 10`}>
      <svg viewBox="0 0 24 24" className="rating-star" aria-hidden="true">
        <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8L5.7 21l1.7-7L2 9.2l7.1-.6L12 2z" />
      </svg>
      <span>{value ? value.toFixed(1) : "—"}</span>
    </div>
  );
}
