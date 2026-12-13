
import { NavLink } from "react-router";

function Sidebar() {

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: "▦" },
    { name: "Applications", path: "/applications", icon: "▤" },
    { name: "Policies", path: "/policies", icon: "▣" },
    { name: "Customers", path: "/customers", icon: "♙" },
    { name: "Claims", path: "/claims", icon: "✓" },
    { name: "Payments", path: "/payment", icon: "₹" },
    { name: "Reports", path: "/report", icon: "▥" }
  ];

  return (
    <aside className="sidebar">

      <h2 className="logo">
        ◆ Drive<span>Sure</span>
      </h2>

      <nav className="sidebar-menu">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-item active" : "menu-item"
            }
          >
            <span>{item.icon}</span>
            {item.name}
          </NavLink>
        ))}

      </nav>
    </aside>
  );
}

export default Sidebar;
