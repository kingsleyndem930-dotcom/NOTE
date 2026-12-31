import { Link } from "react-router-dom";

function Navbar({ user, onLogout, onToggleMenu }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        {onToggleMenu && (
          <button
            type="button"
            className="menu-button"
            onClick={onToggleMenu}
            aria-label="Toggle navigation menu"
          >
            ☰
          </button>
        )}
        <Link to={user ? "/dashboard" : "/"} className="brand-link">
          <img
            src="/krystal-foundation-logo.svg"
            alt="Krystal Foundation"
            className="brand-logo"
          />
        </Link>
      </div>

      <nav className="navbar-right" aria-label="Top navigation">
        {user ? (
          <>
            <span className="navbar-user">Hi, {user.name}</span>
            <Link to="/notes/new" className="btn btn-primary btn-small">
              + New Note
            </Link>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              onClick={onLogout}
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-secondary btn-small">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-small">
              Register
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
