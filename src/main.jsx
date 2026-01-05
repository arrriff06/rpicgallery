// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";

// 🔹 App routes
import AppRoutes from "./routes/AppRoutes";

// 🔹 Global styles (always here)
import "./styles/global.css";
import "./styles/gallery.css";
import "./styles/upload.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppRoutes />
  </React.StrictMode>
);
