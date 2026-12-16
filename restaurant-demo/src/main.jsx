
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";

function Root() {
  const currentPath = window.location.pathname;

  if (currentPath === "/admin") {
    return <AdminLogin />;
  }

  if (
    currentPath === "/admin/dashboard" ||
    currentPath === "/admin/dashboard/reservations"
  ) {
    return <AdminDashboard />;
  }

  return <App />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);
