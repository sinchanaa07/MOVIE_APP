import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Favorites() {
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavs(data);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Favorites</h1>
      {favs.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", marginTop: "20px" }}>
          {favs.map((movie) => (
            <Link
              key={movie.imdbID}
              to={`/movie/${movie.imdbID}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div style={{
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "10px",
                margin: "10px",
                width: "200px",
                textAlign: "center",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                transition: "transform 0.2s"
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >
                <img src={movie.Poster} alt={movie.Title} width="150" />
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;