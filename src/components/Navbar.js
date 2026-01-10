import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      background: "#222",
      color: "white",
      padding: "15px 20px",
      display: "flex",
      alignItems: "center",
      fontFamily: "Arial, sans-serif",
      fontWeight: "bold"
    }}>
      <Link to="/" style={{ color: "white", marginRight: "20px", textDecoration: "none" }}>Home</Link>
      <Link to="/favorites" style={{ color: "white", textDecoration: "none" }}>Favorites</Link>
    </nav>
  );
}

export default Navbar;