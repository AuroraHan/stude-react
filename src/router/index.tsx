import React from "react";
import { createBrowserRouter } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";
import OtherLayout from "@/layouts/OtherLayout";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import NotFound from "@/pages/404";
import List from "@/pages/manage/List";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "login",
        element: <Login></Login>,
      },
      {
        path: "*",
        element: <NotFound></NotFound>,
      },
    ],
  },
  {
    path: "otherpage",
    element: <OtherLayout></OtherLayout>,
    children: [
      {
        path: "list/:_id",
        element: <List></List>,
      },
    ],
  },
]);

export default router;
