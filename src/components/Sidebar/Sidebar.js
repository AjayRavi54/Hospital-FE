import "./Sidebar.css";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h3 className="sidebar-title">Menu</h3>

      <nav className="nav-links">
        <Link to="/dashboard" className="nav-item">🏠 Home</Link>
        <Link to="/dashboard/profile" className="nav-item">👤 Profile</Link>
        <Link to="/dashboard/settings" className="nav-item">⚙️ Settings</Link>
      </nav>
    </div>
  );
};

export default Sidebar;