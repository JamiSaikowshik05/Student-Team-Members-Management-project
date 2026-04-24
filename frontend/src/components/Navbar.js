import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span>🎓</span>
        SRM Team Manager
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>
            Add Member
          </NavLink>
        </li>
        <li>
          <NavLink to="/members" className={({ isActive }) => (isActive ? "active" : "")}>
            View Members
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
