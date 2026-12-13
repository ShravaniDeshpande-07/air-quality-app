
import { NavLink } from "react-router-dom";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "" : "sidebar-closed"}`}>
      <div className="brand">
        <div className="brand-icon">AQ</div>
        <div>
          <h2>AirWatch</h2>
          <span>Environmental Analytics</span>
        </div>
      </div>

      <div className="sidebar-section">
        <span className="sidebar-label">WORKSPACE</span>

        <NavLink to="/" end className="nav-item">
          <span>▦</span> Overview
        </NavLink>

        <NavLink to="/air-quality" className="nav-item">
          <span>◷</span> Air Quality
        </NavLink>

        <NavLink to="/historical" className="nav-item">
          <span>⌁</span> Historical Trends
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="location-label">MONITORING LOCATION</div>
        <strong>Pune, Maharashtra</strong>
        <span>India</span>
      </div>
    </aside>
  );
}
