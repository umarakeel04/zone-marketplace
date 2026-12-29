import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/design.css";
import "./styles/sections.css";
import "./styles/marketplace.css";
import "./styles/opening.css";
import "./styles/window.css";
import "./styles/market.css";
import "./styles/motion.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
