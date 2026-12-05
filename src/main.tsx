import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/vendor/index-DMHFJu5V.css";
import "./styles/vendor/_index-paj8fRmk.css";
import "./styles/vendor/siteContent-Csls8rq5.css";
import "./styles/vendor/VideoPlayer-DDMq0sSD.css";
import "./styles/vendor/SiteFooter-BG543BaK.css";
import "./styles/fonts.css";
import "./styles/app.css";

const root = document.getElementById("root");
if (!root) throw new Error("找不到 #root");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
