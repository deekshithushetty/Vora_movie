import "./Home.css";
import { useEffect, useRef, useState } from "react";

import Navbar from "../components/Navbar";
import Tabs from "../components/Tabs";
import MovieCard from "../components/MovieCard";
import Loader from "../components/Loader";

import {
  getPopularMovies,
  getTrendingMovies,
  getLatestMovies,
  searchMoviesTMDB,
} from "../services/tmdb";
import MovieGridSkeleton from "../components/MovieGridSkeleton";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const debounceTimer = useRef(null);

  useEffect(() => {
    if (searchQuery !== "") return;
    fetchMovies(activeTab, page);
  }, [activeTab, page, searchQuery]);

  const fetchMovies = async (tab, pageNumber) => {
    setLoading(true);
    try {
      let data;
      if (tab === "all" || tab === "popular") {
        data = await getPopularMovies(pageNumber);
      } else if (tab === "trending") {
        data = await getTrendingMovies(pageNumber);
      } else if (tab === "latest") {
        data = await getLatestMovies(pageNumber);
      }
      setMovies(data.results || []);
      setTotalPages(data.total_pages || 1);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setPage(1);
    setSearchQuery("");
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setPage(1);

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    if (query.trim() === "") return;

    debounceTimer.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchMoviesTMDB(query, 1);
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (err) {
        console.error(err);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const handlePageChange = async (newPage) => {
    setPage(newPage);
    setLoading(true);
    try {
      if (searchQuery) {
        const data = await searchMoviesTMDB(searchQuery, newPage);
        setMovies(data.results || []);
        setTotalPages(data.total_pages || 1);
      } else {
        fetchMovies(activeTab, newPage);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar onSearch={handleSearch} suggestions={movies} />

      <main className="home">
        {/* Tabs */}
        {searchQuery === "" && (
          <section className="home-tabs">
            <Tabs activeTab={activeTab} setActiveTab={handleTabChange} />
          </section>
        )}

        {/* Loader */}
        {loading && <MovieGridSkeleton />}


        {/* Empty State */}
        {!loading && movies.length === 0 && (
          <div className="empty-state">
            <h2>No movies found 🎬</h2>
            <p>Try searching with a different keyword.</p>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && movies.length > 0 && (
          <>
            <section className="movie-grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={{
                    _id: movie.id,
                    name: movie.title,
                    image: movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://via.placeholder.com/300",
                    user_Rating: movie.vote_average
                      ? movie.vote_average.toFixed(1)
                      : "N/A",
                  }}
                />
              ))}
            </section>

            {/* Pagination */}
            <nav className="pagination" aria-label="Pagination">
              <button
                className="page-btn"
                disabled={page === 1}
                onClick={() => handlePageChange(page - 1)}
              >
                ← Previous
              </button>

              <span className="page-info">
                Page <strong>{page}</strong> of {totalPages}
              </span>

              <button
                className="page-btn"
                disabled={page === totalPages}
                onClick={() => handlePageChange(page + 1)}
              >
                Next →
              </button>
            </nav>
          </>
        )}
      </main>
    </>
  );
};

export default Home;
