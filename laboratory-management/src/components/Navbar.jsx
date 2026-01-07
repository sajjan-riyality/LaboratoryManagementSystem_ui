import { NavLink } from "react-router-dom";
import { useState } from "react";
// import "../styles/navbar.css";

function Navbar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query); // call parent function
  };

  return (
    <nav className="navbar px-3 py-2 d-flex align-items-center justify-content-between">
      {/* Brand */}
      {/* <div className="navbar-brand d-flex align-items-center gap-2">
        <span className="brand-logo">🧪</span>
        <h2 className="mb-0">Lab Management</h2>
      </div> */}
      {/* Search Bar */}
      <form className="d-flex ms-3 me-3" onSubmit={handleSearch}>
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="btn btn-outline-light">
          Search
        </button>
      </form>

      {/* Links */}
      <ul className="navbar-links d-flex gap-3 list-unstyled mb-0">
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "active" : "")}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/patients" className={({ isActive }) => (isActive ? "active" : "")}>
            Patients
          </NavLink>
        </li>
        <li>
          <NavLink to="/tests" className={({ isActive }) => (isActive ? "active" : "")}>
            Tests
          </NavLink>
        </li>
        <li>
          <NavLink to="/reports" className={({ isActive }) => (isActive ? "active" : "")}>
            Reports
          </NavLink>
        </li>
      </ul>

      

      {/* User Section */}
      <div className="navbar-user d-flex align-items-center gap-2">
        <i className="fas fa-user-circle" style={{ fontSize: '1.5rem' }}></i>
        <span className="user-name">Admin</span>
      </div>
    </nav>
  );
}

export default Navbar;
