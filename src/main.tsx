import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "../../cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/index-DMHFJu5V.css";
import "../../cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/_index-paj8fRmk.css";
import "../../cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/siteContent-Csls8rq5.css";
import "../../cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/VideoPlayer-DDMq0sSD.css";
import "../../cdn.shopify.com/oxygen-v2/53091/115564/237336/5304695/assets/SiteFooter-BG543BaK.css";
import "./styles/fonts.css";
import "./styles/app.css";

const root = document.getElementById("root");
if (!root) throw new Error("找不到 #root");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
