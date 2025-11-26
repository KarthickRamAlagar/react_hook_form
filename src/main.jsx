import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FormPage from "./pages/FormPage.jsx";
import UserPage from "./pages/UserPage.jsx";
import { StrictMode } from "react";
import HookForm from "./pages/HookForm.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: (
      <h2
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "red",
        }}
      >
        App component is not Mounted Yet
      </h2>
    ),
    children: [
      {
        path: "/formPage",
        element: <HookForm />,
      },
      {
        path: "/userInfo",
        element: <UserPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
