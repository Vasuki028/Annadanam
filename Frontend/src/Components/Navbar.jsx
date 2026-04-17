import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="top-nav">
      <div className="top-nav-inner">
        <Link className="brand" to="/">
          Annadaanam <span>Connect</span>
        </Link>

        <div className="nav-links">
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/">
            Home
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/donations">
            Donations
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/donate">
            Donate
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/register">
            Register
          </NavLink>
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/login">
            Login
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
