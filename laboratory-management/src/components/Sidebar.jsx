import { NavLink, useLocation } from "react-router-dom";
import {
  FaSignOutAlt,
  FaUserPlus,
  FaUsers,
  FaTachometerAlt,
  FaFileAlt,
} from "react-icons/fa";

function Sidebar() {
  const location = useLocation();

  // Sidebar items
  const sidebarItems = [
    { name: "Dashboard", link: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Add Patient", link: "/patients/add", icon: <FaUserPlus /> },
    { name: "All Patients", link: "/patients/list", icon: <FaUsers /> },
    { name: "Reports", link: "/reports", icon: <FaFileAlt /> },
  ];

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
      
       
        <h2 className="mb-0"> <span className="brand-logo">🧪</span> Lab Management</h2>
      
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <ul>
          {sidebarItems.map((item, index) => (
            <li key={index}>
              <NavLink
                to={item.link}
                className={({ isActive }) =>
                  isActive || location.pathname.startsWith(item.link)
                    ? "active"
                    : ""
                }
              >
                <span className="sidebar-icon">{item.icon}</span>
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="sidebar-logout">
        <button className="logout-btn">
          <FaSignOutAlt style={{ marginRight: "8px" }} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
