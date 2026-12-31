import { NavLink } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/notes", label: "All Notes" },
    { to: "/notes/new", label: "Create Note" },
    { to: "/subjects", label: "Subjects" },
    { to: "/profile", label: "Profile" },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`} aria-label="Sidebar navigation">
      <div className="sidebar-header">
        <span className="sidebar-title">Menu</span>
        {onClose && (
          <button
            type="button"
            className="sidebar-close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            ✕
          </button>
        )}
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
