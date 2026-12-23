import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./src/App";

hydrateRoot(
  document.getElementById("root"),
  <React.StrictMode>
    <App initialPathname={window.location.pathname} />
  </React.StrictMode>
);
