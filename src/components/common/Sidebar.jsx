import {
  LayoutDashboard, UserRoundSearch, Activity, FlaskConical, Syringe,
  Pill, Warehouse, ClipboardList, BarChart3, Users, X,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const items = [
  { label: "Overview", to: "/dashboard", icon: LayoutDashboard },
  { label: "Card Room", to: "/card-room/search", icon: UserRoundSearch },
  { label: "Emergency", to: "/emergency", icon: Activity },
  { label: "Laboratory", to: "/laboratory", icon: FlaskConical },
  { label: "Injection / Dressing", to: "/injection-dressing", icon: Syringe },
  { label: "Dispensary", to: "/dispensary", icon: Pill },
  { label: "Drug Store", to: "/drug-store", icon: Warehouse },
  { label: "Records", to: "/records/visits", icon: ClipboardList },
  { label: "Reports", to: "/reports", icon: BarChart3 },
  { label: "Users", to: "/admin/users", icon: Users },
];

export default function Sidebar({ open, onClose }) {
  const { logout } = useAuth();
  return (
    <>
      {open && <button className="sidebar-backdrop" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <img src="/mau-logo.png" alt="MAU" />
          <div>
            <strong>MAU Clinic</strong>
            <span>Management System</span>
          </div>
          <button className="sidebar-close" onClick={onClose}><X size={18} /></button>
        </div>
        <nav>
          {items.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="logout-btn" onClick={logout}>Sign out</button>
      </aside>
    </>
  );
}
