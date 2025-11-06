import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout/HomeLayout";
import { Component } from "react";
import Login from "../Pages/Authentication/Login";
import SignUp from "../Pages/Authentication/SignUp";
import Home from "../Pages/Home/Home";
import PlantDetails from "../Pages/PlantDetails/PlantDetails";
import MyProfile from "../Pages/MyProfile";
import Plants from "../Pages/Plants";
import PrivateRoutes from "./PrivateRoutes";
import Loading from "../Pages/Loading";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("/plantsData.json"),
        hydrateFallbackElement: <Loading/>
      },
      {
        path: "plants",
        Component: Plants,
        loader: () => fetch("/plantsData.json"),
        hydrateFallbackElement: <Loading/>
      },
      {
        path: "plants/:id",
        element: (
          <PrivateRoutes>
            <PlantDetails />
          </PrivateRoutes>
        ),
        loader: () => fetch("/plantsData.json"),
        hydrateFallbackElement: <Loading/>
      },
      {
        path: "profile",
        element: (
          <PrivateRoutes>
            <MyProfile />
          </PrivateRoutes>
        ),
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: SignUp,
      },
      {
        path: "*",
        element: <h2>error 404</h2>,
      },
    ],
  },
]);
