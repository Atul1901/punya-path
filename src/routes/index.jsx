// src/routes.js
import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import LoadingSpinner from "../component/loader"; // Your loading component

// Lazy load all page components
const Home = lazy(() => import("../pages/homepage"));
// const About = lazy(() => import("./pages/About"));
// const Contact = lazy(() => import("./pages/Contact"));
// const Products = lazy(() => import("./pages/Products"));
// const ProductDetails = lazy(() => import("./pages/ProductDetails"));
// const NotFound = lazy(() => import("./pages/NotFound"));

// Create a wrapper component for lazy loading
const LazyComponent = ({ Component }) => (
  <Suspense fallback={<LoadingSpinner />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <LazyComponent Component={Home} />,
  },
  // //   {
  // //     path: "/about",
  // //     element: <LazyComponent Component={About} />,
  // //   },
  // //   {
  // //     path: "/contact",
  // //     element: <LazyComponent Component={Contact} />,
  // //   },
  // //   {
  // //     path: "/products",
  // //     element: <LazyComponent Component={Products} />,
  // //   },
  // //   {
  // //     path: "/products/:id",
  // //     element: <LazyComponent Component={ProductDetails} />,
  // //   },
  //   {
  //     path: "*",
  //     element: <LazyComponent Component={NotFound} />,
  //   },
]);

export default router;
