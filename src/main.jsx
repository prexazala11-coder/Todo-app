import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Datafetching from "./context/Datafetching.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Datafetching>
      <App />
    </Datafetching>
  </StrictMode>
);
