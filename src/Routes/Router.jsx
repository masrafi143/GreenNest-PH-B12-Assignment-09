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
import ErrorPage from "../Pages/Error404/ErrorPage";
import AboutUs from "../Pages/AboutUs/AboutUs";
import ContactUs from "../Pages/ContactUs/ContactUs";
import PrivacyPolicy from "../Pages/PrivacyPolicy/PrivacyPolicy";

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

            <PlantDetails />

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
        path: "about-us",
        Component: AboutUs,
      },
      {
        path: "contact",
        Component: ContactUs,
      },
      {
        path: "privacy-policy",
        Component: PrivacyPolicy,
      },
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: SignUp,
      },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);
