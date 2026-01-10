import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails } from "../services/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(favs.some(m => m.imdbID === id));
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  const addToFavorites = () => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.find(m => m.imdbID === movie.imdbID)) {
      favs.push(movie);
      localStorage.setItem("favorites", JSON.stringify(favs));
      setIsFav(true);
      alert("Added to Favorites!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <img src={movie.Poster} alt={movie.Title} width="200" />
      <h2>{movie.Title}</h2>
      <p>{movie.Plot}</p>
      <p>Genre: {movie.Genre}</p>
      <p>Actors: {movie.Actors}</p>
      <button
        onClick={addToFavorites}
        style={{
          padding: "10px 15px",
          marginTop: "15px",
          backgroundColor: isFav ? "#888" : "#222",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: isFav ? "not-allowed" : "pointer"
        }}
        disabled={isFav}
      >
        {isFav ? "Already in Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

export default MovieDetails;