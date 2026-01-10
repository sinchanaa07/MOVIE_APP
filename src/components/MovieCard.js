import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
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
      <Link to={`/movie/${movie.imdbID}`} style={{ textDecoration: "none", color: "inherit" }}>
        <img src={movie.Poster} alt={movie.Title} width="150" />
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
}

export default MovieCard;
