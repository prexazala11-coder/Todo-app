import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout/Layout";
import Homepage from "./pages/Homepage";
import Aboutpage from "./pages/Aboutpage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import LogoutModal from "./components/LogoutModal";
import ProtectedRoute from "./pages/ProtectedRoute";
import TodoDetailPage from "./pages/TodoDetailPage";
import AllTodospage from "./pages/AllTodospage";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        { path: "/", element: <Homepage /> },
        { path: "/about", element: <Aboutpage /> },
        { path: "/todo/:todoId", element: <TodoDetailPage /> }, //todoId dynamic parameter :id ma gme e id lkhi ae btvse
        { path: "/alltodo", element: <AllTodospage /> },
      ],
    },
    { path: "/login", element: <Login /> },
    { path: "/reg", element: <Register /> },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
