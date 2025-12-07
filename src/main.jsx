import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// App-level styles — uncomment or add your own styles in src/index.css
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
