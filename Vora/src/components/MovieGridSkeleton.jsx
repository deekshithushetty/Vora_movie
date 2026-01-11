import MovieCardSkeleton from "./MovieCardSkeleton";

const MovieGridSkeleton = ({ count = 12 }) => {
  return (
    <div className="movie-grid">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
};

export default MovieGridSkeleton;
