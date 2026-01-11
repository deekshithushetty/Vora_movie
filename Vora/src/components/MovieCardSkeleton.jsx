import "./Skeleton.css";

const MovieCardSkeleton = () => {
  return (
    <div className="movie-card skeleton-card">
      <div className="skeleton-poster"></div>

      <div className="skeleton-content">
        <div className="skeleton-line title"></div>
        <div className="skeleton-line rating"></div>
      </div>
    </div>
  );
};

export default MovieCardSkeleton;
