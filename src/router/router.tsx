import { createBrowserRouter, type RouteObject } from "react-router-dom";
import App from "../App";
import Warehouse from "../components/Warehouse";
import Orders from "../components/Orders";
import Cart from "../components/Cart";
import Settings from "../components/Settings";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Warehouse />,
      },
      {
        path: "orders",
        element: <Orders />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "settings",
        element: <Settings />,
      },

    ],
  },
];

export const router = createBrowserRouter(routes);
