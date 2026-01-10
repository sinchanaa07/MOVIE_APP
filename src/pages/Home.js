import { useState } from "react";
import { searchMovies } from "../services/api";
import MovieCard from "../components/MovieCard";

function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!query) return setError("Enter a movie name!");
    const data = await searchMovies(query);
    if (data.Response === "False") {
      setError(data.Error);
      setMovies([]);
    } else {
      setError("");
      setMovies(data.Search);
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "5px", width: "250px" }}
      />
      <button onClick={handleSearch} style={{ padding: "5px 10px", marginLeft: "10px" }}>
        Search
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;