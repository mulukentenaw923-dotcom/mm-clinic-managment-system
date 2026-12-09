import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Sidebar from "../components/common/Sidebar";

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="dashboard-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="dashboard-main">
        <Navbar onMenu={() => setMenuOpen(true)} />
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}
