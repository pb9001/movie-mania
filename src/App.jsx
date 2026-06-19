import { useState } from "react";
import axios from "axios";
import Card from "./Card";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchMovies = async () => {
    if (!query.trim()) return;

    setLoading(true);
    setMessage("");

    const key = "b0104fc3";

    const res = await axios.get(
      `https://www.omdbapi.com/?apikey=${key}&s=${query}`
    );

    if (res.data.Response === "True") {
      setMovies(res.data.Search);
    } else {
      setMovies([]);
      setMessage("No movies found");
    }

    setLoading(false);
  };

  return (
    <div className="app">

      {/* Navbar */}
      <header className="navbar">
        <div className="logo-title">MOVIE MANIA</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Movies</li>
          <li>TV Shows</li>
          <li>Awards</li>
          <li>Celebrities</li>
        </ul>

        <div className="nav-right">
          <button className="login-btn">Login</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="overlay">

          <h1>Discover Your Next Movie</h1>
          <p>Search thousands of movies instantly with Movie Mania</p>

          <div className="hero-search">
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") fetchMovies();
              }}
            />

            <button onClick={fetchMovies}>Search</button>
          </div>

        </div>
      </section>

      {/* Loading */}
      {loading && <p className="info">Loading...</p>}

      {/* Error Message */}
      {message && (
        <p className="info error">
          {message} "{query}"
        </p>
      )}

      {/* Results Header */}
      {movies.length > 0 && (
        <section className="results">
          <h2>🎬 Search Results</h2>
          <p className="movie-count">{movies.length} movies found</p>
        </section>
      )}

      {/* Movies Grid */}
      <div className="container">
        {movies.map((movie) => (
          <Card key={movie.imdbID} movie={movie} />
        ))}
      </div>

    </div>
  );
}

export default App;