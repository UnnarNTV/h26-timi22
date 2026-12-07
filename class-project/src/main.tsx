import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Recipes } from "./pages/Recipes";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { Layout } from "./components/Layout";
import { RecipesDetail } from "./pages/RecipeDetail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Recipes },
      { path: "uppskrift/:id", Component: RecipesDetail },
      { path: "um-okkur", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
