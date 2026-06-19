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

      <h1 className="title">MOVIE MANIA</h1>
      <p className="subtitle">Search your favourite movies instantly</p>

      <div className="search">
        <input
          type="text"
          placeholder="Search for movies..."
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={fetchMovies}>Search</button>
      </div>

      {loading && <p className="info">Loading...</p>}

      {message && (
        <p className="info error">
          {message} "{query}"
        </p>
      )}

      <div className="container">
        {movies.map((movie) => (
          <Card key={movie.imdbID} movie={movie} />
        ))}
      </div>

    </div>
  );
}

export default App;