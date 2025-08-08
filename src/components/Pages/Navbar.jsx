import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "./AuthContextData";
import { toast } from "react-toastify";
import noPhoto from "../../assets/default.jpg";
import { FaMoon, FaSun } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdCloseCircle } from "react-icons/io";
import "react-tooltip/dist/react-tooltip.css";
import "./Mycss.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [theme, setTheme] = useState("light");
  const handleLogout = () => {
    logout()
      .then(() => {
        toast.success("Logged out done successfully!");
        setMobileMenu(false);
      })
      .catch(() => toast.error("Logout failed!"));
  };

  const changeTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const navLinks = (
    <>
      <NavLink
        to="/"
        className="text-base px-3 py-1"
        onClick={() => setMobileMenu(false)}
      >
        Home
      </NavLink>
      <NavLink
        to="/groups"
        className="text-base px-3 py-1"
        onClick={() => setMobileMenu(false)}
      >
        All Groups
      </NavLink>
      <NavLink
        to="/createGroup"
        className="text-base px-3 py-1"
        onClick={() => setMobileMenu(false)}
      >
        Create Group
      </NavLink>
      <NavLink
        to="/mygroups"
        className="text-base px-3 py-1"
        onClick={() => setMobileMenu(false)}
      >
        My Groups
      </NavLink>
    </>
  );

  const authLinks = user ? (
    <div className="flex items-center gap-3">
      <div
        className="tooltip tooltip-bottom"
        data-tip={user.displayName || "Reload Browser"}
      >
        <img
          className="w-10 h-10 rounded-full"
          src={user?.photoURL || noPhoto}
          alt="user Photo"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = noPhoto;
          }}
        />
      </div>
      <button
        onClick={handleLogout}
        className="text-white px-2 w-fit lg:px-4 xl:px-4 py-2 text-sm font-bold bg-[#f84456] rounded-lg hover:bg-purple-600"
      >
        Logout
      </button>
    </div>
  ) : (
    <div className="flex gap-3">
      <Link
        to="/login"
        className="text-white px-2 w-fit lg:px-4 xl:px-4 py-2 text-sm font-bold bg-[#e7717d] rounded-lg hover:bg-purple-600"
        onClick={() => setMobileMenu(false)}
      >
        Login
      </Link>
      <Link
        to="/register"
        className="text-white px-2 w-fit lg:px-4 xl:px-4 py-2 text-sm font-bold bg-[#e7717d] rounded-lg hover:bg-purple-600"
        onClick={() => setMobileMenu(false)}
      >
        Register
      </Link>
    </div>
  );

  return (
    <div className="bg-[#A294F9] shadow-lg sticky top-0 z-50">
      <div className="navbar max-w-7xl mx-auto text-white px-4 py-2 flex items-center justify-between">
        <div className="flex-none">
          <Link to="/">
            <img src={logo} alt="logo" className="h-12 w-auto" />
          </Link>
        </div>
        <button className="" onClick={changeTheme}>
          {theme === "light" ? <FaMoon size={25} /> : <FaSun size={25} />}
        </button>

        <div className="hidden lg:flex items-center gap-4">
          <ul className="menu menu-horizontal px-1 gap-2 text-base font-medium">
            {navLinks}
          </ul>
        </div>

        <div className="hidden lg:flex items-center gap-4">{authLinks}</div>

        <div className="lg:hidden">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="text-white text-2xl"
          >
            {mobileMenu ? <IoMdCloseCircle /> : <GiHamburgerMenu />}
          </button>
        </div>
      </div>

      {mobileMenu && (
        <div className="lg:hidden bg-[#A294F9] text-white flex flex-col gap-4 px-6 py-4">
          {navLinks}
          {authLinks}
        </div>
      )}
    </div>
  );
};

export default Navbar;
