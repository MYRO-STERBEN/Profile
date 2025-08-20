import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "react-bootstrap";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <Button
        variant="outline-secondary"
        size="sm"
        className="toggle-btn mb-3"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "»" : "«"}
      </Button>

      {!collapsed && (
        <nav>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Profile
          </Link>
          <Link
            to="/articles"
            className={location.pathname === "/articles" ? "active" : ""}
          >
            My Articles
          </Link>
        </nav>
      )}
    </div>
  );
}

export default Sidebar;