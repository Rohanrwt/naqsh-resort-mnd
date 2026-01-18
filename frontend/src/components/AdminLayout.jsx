import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getAdminMe } from "../utils/api";

function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        navigate("/admin");
        return;
      }

      try {
        const result = await getAdminMe();
        setAdmin(result.admin);
      } catch (err) {
        localStorage.removeItem("adminToken");
        navigate("/admin");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  if (loading) {
    return (
      <div className="admin-layout">
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  const navItems = [
    { path: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/admin/bookings", label: "Bookings", icon: "📋" },
    { path: "/admin/calendar", label: "Calendar", icon: "📅" },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-logo">NAQSH</div>

        <nav>
          <ul className="admin-nav">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={location.pathname === item.path ? "active" : ""}
                >
                  <span>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ marginTop: "auto" }}>
          <div
            style={{
              padding: "var(--space-md)",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              marginTop: "var(--space-md)",
            }}
          >
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--color-sand)",
                marginBottom: "var(--space-sm)",
              }}
            >
              Logged in as
            </p>
            <p style={{ color: "var(--color-ivory)", fontWeight: "500" }}>
              {admin?.name}
            </p>
          </div>

          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "var(--space-sm) var(--space-md)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "var(--color-sand)",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
              marginTop: "var(--space-sm)",
              transition: "all var(--transition-fast)",
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}

export default AdminLayout;
