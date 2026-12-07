
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>
        <span>SkillBridge <b>AI</b></span>
      </Link>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-actions">
        <Link to="/dashboard" className="login-btn">
          Login
        </Link>

        <Link to="/dashboard" className="nav-cta">
          Get Started
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
