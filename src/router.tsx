import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import FacilitatorGuard from "./components/FacilitatorGuard";
import Home from "./pages/Home";
import About from "./pages/About";
import Simulations from "./pages/Simulations";
import Contact from "./pages/Contact";
import FacilitatorLogin from "./pages/FacilitatorLogin";
import FacilitatorDashboard from "./pages/FacilitatorDashboard";
import NotFound from "./pages/NotFound";

function RedirectToPortal() {
  return <Navigate to="/facilitator" replace />;
}

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: Home },
        { path: "about", Component: About },
        { path: "simulations", Component: Simulations },
        { path: "contact", Component: Contact },
        { path: "facilitator/login", Component: FacilitatorLogin },
        {
          path: "facilitator",
          Component: FacilitatorGuard,
          children: [
            { index: true, Component: FacilitatorDashboard },
            { path: "videos/:videoId", Component: RedirectToPortal },
          ],
        },
        { path: "*", Component: NotFound },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);
