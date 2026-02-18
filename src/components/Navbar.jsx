import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logoContainer}>
        <img src={logo} alt="Logo" style={styles.logo} />
        
      </div>

      <div>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    background: "#0078D4",
    color: "white",
    alignItems: "center"
  },
  logoContainer: {
    display: "flex",
    alignItems: "center"
  },
  logo: {
    width: "60px",
    height: "60px",
    objectFit: "contain"
  },
  link: {
    display: "inline-block",
    marginLeft: "20px",
    padding: "10px 25px",
    borderRadius: "10px",
    backgroundColor: "#094a7c",
    color: "white",
    textDecoration: "none",
    fontSize: "20px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "0.3s"
  }
};

export default Navbar;
