import { createBrowserRouter } from "react-router-dom";
import { RouterProvider } from "react-router/dom";
import HomePage from "./components/home-page";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
