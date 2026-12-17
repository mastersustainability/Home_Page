import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router";
import { FacilitatorAuthProvider } from "./lib/facilitatorAuth";
import { router } from "./router";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FacilitatorAuthProvider>
      <RouterProvider router={router} />
    </FacilitatorAuthProvider>
  </StrictMode>,
);
