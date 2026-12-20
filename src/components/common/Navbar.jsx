import { Menu, Search, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Navbar({ onMenu }) {
  const { user } = useAuth();
  return (
    <header className="navbar">
      <button className="icon-btn mobile-menu" onClick={onMenu} aria-label="Open menu">
        <Menu size={21} />
      </button>
      <label className="global-search">
        <Search size={17} />
        <input placeholder="Search patients, visits, or records..." />
      </label>
      <div className="navbar-actions">
        <button className="icon-btn" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>
        <div className="nav-avatar">{user?.name?.[0] || "U"}</div>
        <div className="nav-user">
          <strong>{user?.name}</strong>
          <span>{user?.role}</span>
        </div>
      </div>
    </header>
  );
}
