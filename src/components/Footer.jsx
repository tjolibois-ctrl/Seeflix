import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <h3>Seeflix</h3>
      <p>© 2025 Seeflix. All rights reserved.</p>
      <div>
        <Link to="/">Home</Link>
        <Link to="/media">Media</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  );
}

export default Footer;