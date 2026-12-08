import { NavLink, Link } from "react-router";

export default function Header({ savatSoni = 0 }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="logo logo-btn">
          TechMarket
        </Link>

        <nav className="nav-menu">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Bosh sahifa
          </NavLink>
          <NavLink to="/katalog" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Katalog
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Admin
          </NavLink>

          <Link to="/savat" className="savat-havola">
            Savat
            <span className="savat-badge">{savatSoni}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
