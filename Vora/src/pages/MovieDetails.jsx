import "./MovieDetails.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { getMovieDetails, getMovieCredits } from "../services/tmdb";
import { addFavorite, removeFavorite, isFavorite } from "../utils/favorites";
import MovieDetailsSkeleton from "../components/MovieDetailsSkeleton";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [favorite, setFavorite] = useState(false);
  const [cast, setCast] = useState([]);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const movieData = await getMovieDetails(id);
        const creditsData = await getMovieCredits(id);

        setMovie(movieData);
        setCast(creditsData.cast.slice(0, 8));
        setFavorite(isFavorite(movieData.id));
      } catch (err) {
        console.error(err);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
  return (
    <>
      <Navbar />
      <MovieDetailsSkeleton />
    </>
  );
}


  if (!movie) {
    return (
      <>
        <Navbar />
        <div className="details-error">
          <h2>Movie not found 🎬</h2>
          <p>Please try another movie.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="movie-details">
        {/* Poster */}
        <aside className="poster-section">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />

          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={() => {
              if (favorite) {
                removeFavorite(movie.id);
              } else {
                addFavorite({
                  id: movie.id,
                  title: movie.title,
                  poster: movie.poster_path,
                  rating: movie.vote_average,
                });
              }
              setFavorite(!favorite);
            }}
            aria-label="Toggle favorite"
          >
            {favorite ? "♥" : "♡"}
            <span>
              {favorite ? "Remove from Favorites" : "Add to Favorites"}
            </span>
          </button>
        </aside>

        {/* Info */}
        <section className="details-info">
          <h1 className="movie-title">{movie.title}</h1>

          <div className="meta">
            <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
            <span>{movie.runtime} min</span>
            <span>{movie.release_date}</span>
          </div>

          <p className="genres">
            {movie.genres.map((g) => g.name).join(" • ")}
          </p>

          <p className="overview">{movie.overview}</p>

          {/* Cast */}
          <div className="actors-section">
            <h2>Top Cast</h2>

            <div className="actors-grid">
              {cast.map((actor) => (
                <div key={actor.id} className="actor-card">
                  <img
                    src={
                      actor.profile_path
                        ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                        : "https://via.placeholder.com/150"
                    }
                    alt={actor.name}
                    loading="lazy"
                  />
                  <p className="actor-name">{actor.name}</p>
                  <p className="actor-role">{actor.character}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default MovieDetails;
