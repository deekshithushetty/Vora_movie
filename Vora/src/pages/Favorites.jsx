import "./Favorites.css";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieCard from "../components/MovieCard";
import { getFavorites } from "../utils/favorites";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  return (
    <>
      <Navbar />

      <main className="favorites">
        {/* Header */}
        <header className="favorites-header">
          <h1>❤️ Your Favorites</h1>
          <p>All the movies you love, in one place.</p>
        </header>

        {/* Empty State */}
        {favorites.length === 0 && (
          <div className="favorites-empty">
            <h2>No favorites yet</h2>
            <p>Browse movies and tap the heart to save them here.</p>
          </div>
        )}

        {/* Favorites Grid */}
        {favorites.length > 0 && (
          <section className="movie-grid">
            {favorites.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={{
                  _id: movie.id,
                  name: movie.title,
                  image: `https://image.tmdb.org/t/p/w500${movie.poster}`,
                  user_Rating: movie.rating,
                }}
              />
            ))}
          </section>
        )}
      </main>
    </>
  );
};

export default Favorites;
