import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query); // Pass the search query up to App
  };

  return (
    <nav className="navbar fixed-top navbar-expand-lg p-3 mb-2 bg-dark navbar-dark text-white">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          NewsVibe
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/business">Business</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/entertainment">Entertainment</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/general">General</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/health">Health</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/science">Science</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/sports">Sports</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/technology">Technology</Link>
            </li>
          </ul>

          {/* 🆕 Search bar added here */}
          <form className="d-flex" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search news..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn btn-outline-light" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

