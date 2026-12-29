
import { createElement } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { paths } from "../../routes/paths";
import "./TopNavbar.css";

const TopNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(paths.login);
  };

  return createElement(
    "header",
    { className: "top-navbar" },

    createElement(
      "div",
      { className: "navbar-brand" },
      createElement("h2", null, "OrthoSphere")
    ),

    createElement(
      "nav",
      { className: "navbar-links" },

      createElement(NavLink, { to: paths.dashboard }, "Dashboard"),
      createElement(NavLink, { to: paths.patients }, "Patients"),
      createElement(NavLink, { to: paths.scheduling }, "Scheduling"),
      createElement(NavLink, { to: paths.communication }, "Communication"),
      createElement(NavLink, { to: paths.billing }, "Billing"),
      createElement(NavLink, { to: paths.settings }, "Settings")
    ),

    createElement(
      "div",
      { className: "navbar-user" },

      createElement(
        "div",
        { className: "user-info" },
        createElement("span", null, user?.name),
        createElement("small", null, user?.role)
      ),

      createElement(
        "button",
        { onClick: handleLogout },
        "Logout"
      )
    )
  );
};

export default TopNavbar;
