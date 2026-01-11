import "./Skeleton.css";

const MovieDetailsSkeleton = () => {
  return (
    <div className="movie-details">
      <div className="poster-section">
        <div className="skeleton-poster large"></div>
        <div className="skeleton-btn"></div>
      </div>

      <div className="details-info">
        <div className="skeleton-line heading"></div>
        <div className="skeleton-line meta"></div>
        <div className="skeleton-line meta short"></div>

        <div className="skeleton-block"></div>

        <div className="skeleton-line subheading"></div>

        <div className="actors-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="actor-card">
              <div className="skeleton-avatar"></div>
              <div className="skeleton-line small"></div>
              <div className="skeleton-line tiny"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailsSkeleton;
