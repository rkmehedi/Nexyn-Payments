import React from "react";
import { Outlet } from "react-router";
import Navbar from "./Pages/Navbar";
import Footer from "./Pages/Footer";

const Layout = () => {
  return (
    <div className="flex flex-col">
      <Navbar />

      <div className=" container mx-auto">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
