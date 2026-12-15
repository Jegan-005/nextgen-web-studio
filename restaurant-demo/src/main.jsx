
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import App from "./App.jsx";
import AdminLogin from "./admin/AdminLogin.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";

const currentPath = window.location.pathname;

let RootComponent;

if (currentPath === "/admin/dashboard") {
  RootComponent = AdminDashboard;
} else if (currentPath === "/admin") {
  RootComponent = AdminLogin;
} else {
  RootComponent = App;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RootComponent />
  </StrictMode>
);
