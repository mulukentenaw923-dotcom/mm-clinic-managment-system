import { Outlet, NavLink, Link } from "react-router-dom";

export default function PublicLayout() {
  return (
    <div className="public-shell">
      <header className="public-navbar">
        <Link className="public-brand" to="/">
          <img src="/mau-logo.png" alt="MAU Clinic" />
          <span>MAU Clinic</span>
        </Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link className="btn btn-primary" to="/login">Staff Login</Link>
      </header>
      <Outlet />
    </div>
  );
}
