import React from "react";
import Home from "./pages/Home";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Products from "./pages/Products";
import RootWrapper from "./pages/RootWrapper";
import Error from "./pages/Error";
import ProductDetails from "./pages/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootWrapper />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "products",
        element: <Products />,
        children: [
          {
            path: ":productID",
            element: <ProductDetails />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
