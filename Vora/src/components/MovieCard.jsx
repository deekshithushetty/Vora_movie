import { Link } from "react-router-dom";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <Link
      to={`/movie/${movie._id}`}
      className="movie-card"
      aria-label={`View details for ${movie.name}`}
    >
      <div className="movie-card__image-wrapper">
        <img
          src={movie.image}
          alt={movie.name}
          loading="lazy"
          onError={(e) => {
            e.target.src = "/placeholder-movie.png";
          }}
        />
      </div>

      <div className="movie-card__content">
        <h3 className="movie-card__title">{movie.name}</h3>

        <div className="movie-card__rating">
          <span aria-hidden="true">⭐</span>
          <span>{movie.user_Rating}</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
