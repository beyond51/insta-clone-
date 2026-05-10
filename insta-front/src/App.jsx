import React, { useEffect, useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Authlayout from "./layouts/authlayout";
import Mainlayout from "./layouts/Mainlayout";
import Home from "./features/home/components/Home";
import Profile from "./features/profile/components/Profile";
import axios from "axios";

const App = () => {
  const [user, setuser] = useState({});
  let fetchuserapi = async () => {
    let res = await axios.get("http://localhost:3000/api/user/me", {
      withCredentials: true,
    });
    setuser(res.data.user);
  };
  useEffect(() => {
    fetchuserapi();
  }, []);
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Authlayout />,
    },
    {
      path: "/main",
      element: <Mainlayout />,
      children: [
        {
          path: "home",
          element: <Home />,
        },
        {
          path: "profile",
          element: <Profile user={user} />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default App;
