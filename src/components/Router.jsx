import React from "react";
import { createBrowserRouter } from "react-router";

import Layout from "./Layout";
import Homepage from "./Pages/Homepage";
import Grouplist from "./Pages/Grouplist";
import GroupDetails from "./Pages/GroupDetails";
import GroupNew from "./Pages/GroupNew";
import Mygroup from "./Pages/Mygroup";
import UpdateGroup from "./Pages/UpdateGroup";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ErrorBig from "./Pages/ErrorBig";
import PrivateRoute from "./PrivateRoute";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/groups", element: <Grouplist /> },
      {
        path: "/group/:id",
        element: (
          <PrivateRoute>
            <GroupDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/createGroup",
        element: (
          <PrivateRoute>
            <GroupNew />
          </PrivateRoute>
        ),
      },
      {
        path: "/mygroups",
        element: (
          <PrivateRoute>
            <Mygroup />
          </PrivateRoute>
        ),
      },
      {
        path: "/updateGroup/:id",
        element: (
          <PrivateRoute>
            <UpdateGroup />
          </PrivateRoute>
        ),
      },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },

      { path: "*", element: <ErrorBig /> },
    ],
  },
]);

export default Router;
