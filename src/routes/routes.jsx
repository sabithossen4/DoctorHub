import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import MainLayouts from "../layouts/MainLayouts";
import Blogs from "../pages/Blogs";
import ContactUs from "../pages/ContactUs";
import ProfileDetails from "../pages/ProfileDetails";
import ErrorPage from "../pages/ErrorPage";
import MyBooking from "../pages/MyBooking";
import { Suspense } from "react";
export const router = createBrowserRouter([

  {
    path: "/",    
    Component: MainLayouts ,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: "/",        
        loader: () => fetch('/doctorsData.json'),
        Component: Home,             
      },      
      {
        path: "/mybooking",
        loader: () => fetch('/doctorsData.json'),
        Component: MyBooking,
      },      
      {
        path: "/blogs",
        loader: () => fetch('/blogData.json'),
        Component: Blogs,
      },
      {
        path: "/contactus",
        Component: ContactUs,
      },
      {
        path: "/profiledetails/:id",
        loader: () => fetch('/doctorsData.json'),
        Component: ProfileDetails,
      },
      
      {
        path: "/tuku",
    element: <div>Hello Tuku</div>,
      },
    ],
  },  
]);