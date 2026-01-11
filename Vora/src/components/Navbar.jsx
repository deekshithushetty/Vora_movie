import { Link } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

const Navbar = ({ onSearch, suggestions = [] }) => {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
    setShowSuggestions(true);
  };

  const clearSearch = () => {
    setQuery("");
    setShowSuggestions(false);
    onSearch?.("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch?.(query);
      setShowSuggestions(false);
    }
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="logo">
        <span>VORA</span>
        <span className="logo-accent">Movies</span>
      </Link>

      {/* Search */}
      <div className="search-box" role="search">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-label="Search movies"
        />

        {query && (
          <button
            className="clear-btn"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            ×
          </button>
        )}

        {showSuggestions && suggestions.length > 0 && (
          <ul className="suggestions" role="listbox">
            {suggestions.slice(0, 5).map((movie) => (
              <li
                key={movie._id || movie.id}
                role="option"
                tabIndex={0}
                onClick={() => {
                  setQuery(movie.title);
                  onSearch?.(movie.title);
                  setShowSuggestions(false);
                }}
              >
                {movie.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Links */}
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/favorites">Favorites</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
