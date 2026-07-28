import { createBrowserRouter, Navigate } from "react-router-dom";
import axios from "axios";

import RootLayout from "./layouts/RootLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Error from "./pages/Error";

export const productsLoader = async () => {
  try {
    const res = await axios("https://fakestoreapi.com/products");
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const homeLoader = async () => {
  try {
    const res = await axios("https://fakestoreapi.com/products?limit=4");
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const productLoader = async ({ params }) => {
  try {
    const res = await axios(`https://fakestoreapi.com/products/${params.id}`);
    return res.data;
  } catch (error) {
    console.log(error);
  }
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Error />,

    children: [
      {
        index: true,
        element: <Navigate to="/login" />,
      },

      {
        path: "login",
        element: <Login />,
      },

      {
        path: "register",
        element: <Register />,
      },

      {
        path: "home",
        loader: homeLoader,
        element: <Home />,
      },

      {
        path: "shop",
        loader: productsLoader,
        element: <Shop />,
      },

      {
        path: "shop/:id",
        loader: productLoader,
        element: <ProductDetails />,
      },

      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);

export default router;