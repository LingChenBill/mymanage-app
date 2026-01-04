import { createBrowserRouter, RouterProvider } from "react-router";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import { App } from "../App";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: "/dashboard", element: <DashboardPage /> },
    ],
  },
]);

export const AppRouter = () => <RouterProvider router={router} />;
