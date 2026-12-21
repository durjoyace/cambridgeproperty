import { lazy } from "react";
import { Navigate } from "react-router-dom";
import { useRoutes, type RouteObject } from "react-router-dom";
import Layout from "./Layout";
import Index from "./pages/Index";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, Component: Index },
      { path: "capital", Component: lazy(() => import("./pages/Capital")) },
      { path: "development", Component: lazy(() => import("./pages/Development")) },
      { path: "management", Component: lazy(() => import("./pages/Management")) },
      { path: "case-studies", Component: lazy(() => import("./pages/CaseStudies")) },
      { path: "sell-your-property", Component: lazy(() => import("./pages/SellYourProperty")) },
      { path: "partners", Component: lazy(() => import("./pages/Partners")) },
      { path: "about/:anchor", Component: lazy(() => import("./pages/Principal")) },
      { path: "about", Component: lazy(() => import("./pages/About")) },
      { path: "contact", Component: lazy(() => import("./pages/Contact")) },
      { path: "insights", Component: lazy(() => import("./pages/Insights")) },
      {
        path: "insights/:slug",
        Component: lazy(() => import("./pages/InsightPost")),
      },
      { path: "portfolio", Component: lazy(() => import("./pages/Portfolio")) },
      {
        path: "portfolio/:slug",
        Component: lazy(() => import("./pages/PropertyDetail")),
      },
      { path: "press", Component: lazy(() => import("./pages/Press")) },
      { path: "privacy", Component: lazy(() => import("./pages/Privacy")) },
      { path: "sell", element: <Navigate to="/sell-your-property" replace /> },
      { path: "acquisitions", element: <Navigate to="/sell-your-property" replace /> },
      // Prerendered to dist/404.html; Vercel serves it as the not-found fallback.
      { path: "404", Component: lazy(() => import("./pages/NotFound")) },
      { path: "*", Component: lazy(() => import("./pages/NotFound")) },
    ],
  },
];

export default function App() {
  return useRoutes(routes);
}
