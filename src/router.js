
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";
import PrivateRoute from "./services/PrivateRoute";
import DashboardLayout from "./components/layout/DashboardLayout";
// plz correct it
import "./App.css"
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  // 🔐 Protected Routes
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "*",
        element: <h>Page Not Fuund</h>
      },
    ],
  },
]);

export default router;