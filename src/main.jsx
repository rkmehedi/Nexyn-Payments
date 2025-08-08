import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import router from "./components/Router";
import { ToastContainer } from "react-toastify";
import AuthContextData from "./components/Pages/AuthContextData.jsx";
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextData>
      <RouterProvider router={router} />
      <ToastContainer />
    </AuthContextData>
  </StrictMode>
);
